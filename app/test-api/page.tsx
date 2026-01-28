'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import http from '@/lib/api/http';
import { API_ENDPOINTS } from '@/lib/api/endpoints';
import { API_BASE_URL } from '@/lib/api/config';

export default function TestAPIPage() {
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const testConnection = async () => {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      console.log('🧪 Testing API connection...');
      console.log('📍 API_BASE_URL:', API_BASE_URL);
      console.log('📍 Path:', API_ENDPOINTS.CATEGORY.LIST);

      const response = await http.get(API_ENDPOINTS.CATEGORY.LIST);
      
      setResult({
        success: true,
        status: response.status,
        statusText: response.statusText,
        data: response.data,
        headers: {
          'content-type': response.headers['content-type'],
        },
        urlCalled: `${API_BASE_URL}${API_ENDPOINTS.CATEGORY.LIST}`,
      });

      console.log('✅ API Response:', response);
    } catch (err: any) {
      const errorDetails = {
        message: err.message,
        code: err.code,
        status: err.response?.status,
        statusText: err.response?.statusText,
        data: err.response?.data,
        isNetworkError: !err.response,
        isCORS: err.message.includes('CORS') || err.message.includes('Network Error'),
        requestUrl: err.config?.url,
        baseURL: err.config?.baseURL,
        fullUrl: err.config?.url?.startsWith('http')
          ? err.config.url
          : err.config?.baseURL
            ? `${err.config.baseURL}${err.config.url}`
            : err.config?.url,
      };

      setError(JSON.stringify(errorDetails, null, 2));
      console.error('❌ API Error:', errorDetails);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Afficher la config au chargement
    console.log('🔧 Environment:', {
      NODE_ENV: process.env.NODE_ENV,
      NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
      API_BASE_URL,
    });
  }, []);

  return (
    <div className="min-h-screen p-8 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
      <Card className="max-w-4xl mx-auto">
        <CardHeader>
          <CardTitle className="text-2xl">🧪 Test de Connexion API</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">
              <strong>Base URL configurée:</strong>{' '}
              <code className="bg-muted px-2 py-1 rounded">
                {API_BASE_URL}
              </code>
            </p>
            <p className="text-sm text-muted-foreground">
              <strong>URL de test:</strong>{' '}
              <code className="bg-muted px-2 py-1 rounded break-all">
                {`${API_BASE_URL}${API_ENDPOINTS.CATEGORY.LIST}`}
              </code>
            </p>
          </div>

          <Button onClick={testConnection} disabled={loading} className="w-full">
            {loading ? 'Test en cours...' : 'Tester la connexion API'}
          </Button>

          {result && (
            <div className="p-4 bg-green-50 dark:bg-green-950/30 rounded-lg border border-green-200 dark:border-green-800">
              <h3 className="font-semibold text-green-800 dark:text-green-200 mb-2">
                ✅ Connexion réussie
              </h3>
              <div className="text-sm space-y-1">
                <p>
                  <strong>Status:</strong> {result.status} {result.statusText}
                </p>
                <p className="break-all">
                  <strong>URL appelée:</strong> {result.urlCalled}
                </p>
                <p>
                  <strong>Content-Type:</strong> {result.headers['content-type']}
                </p>
                <details className="mt-2">
                  <summary className="cursor-pointer font-semibold">Données reçues</summary>
                  <pre className="mt-2 p-2 bg-white dark:bg-slate-900 rounded text-xs overflow-auto max-h-64">
                    {JSON.stringify(result.data, null, 2)}
                  </pre>
                </details>
              </div>
            </div>
          )}

          {error && (
            <div className="p-4 bg-red-50 dark:bg-red-950/30 rounded-lg border border-red-200 dark:border-red-800">
              <h3 className="font-semibold text-red-800 dark:text-red-200 mb-2">
                ❌ Erreur de connexion
              </h3>
              <pre className="text-xs overflow-auto max-h-96 bg-white dark:bg-slate-900 p-2 rounded">
                {error}
              </pre>
            </div>
          )}

          <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-950/30 rounded-lg border border-blue-200 dark:border-blue-800">
            <h3 className="font-semibold text-blue-800 dark:text-blue-200 mb-2">
              📋 Instructions de diagnostic
            </h3>
            <ol className="text-sm space-y-1 list-decimal list-inside">
              <li>Ouvre DevTools (F12) → onglet <strong>Network</strong></li>
              <li>Clique sur "Tester la connexion API"</li>
              <li>Dans Network, trouve la requête vers <code>/api/category</code></li>
              <li>Vérifie :
                <ul className="list-disc list-inside ml-4 mt-1">
                  <li><strong>Request URL:</strong> doit être <code>https://confused-farah-malieats-e30e6967.koyeb.app/api/category</code></li>
                  <li><strong>Status:</strong> 200 (OK), 401 (auth), 404 (not found), ou CORS error</li>
                  <li><strong>Response Headers:</strong> cherche <code>Access-Control-Allow-Origin</code></li>
                </ul>
              </li>
            </ol>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
