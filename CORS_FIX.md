# 🔧 Correction CORS pour SecurityConfig.java

## ❌ Problème actuel

Dans `corsConfigurationSource()`, tu as :
```java
configuration.setAllowedOriginPatterns(List.of(
    "http://localhost:8081", // ❌ C'est le BACKEND, pas le frontend !
    "http://localhost:3000", // ✅ OK
    "https://confused-farah-malieats-e30e6967.koyeb.app"
));
```

**`http://localhost:8081` est le port du BACKEND**, pas du frontend. Le frontend Next.js tourne sur **3000 ou 3001**.

## ✅ Solution : Remplacer par

```java
@Bean
public CorsConfigurationSource corsConfigurationSource() {
    CorsConfiguration configuration = new CorsConfiguration();
    configuration.setAllowedOriginPatterns(List.of(
        "http://localhost:3000",  // ✅ Frontend Next.js (port par défaut)
        "http://localhost:3001",  // ✅ Frontend Next.js (si 3000 est occupé)
        "https://confused-farah-malieats-e30e6967.koyeb.app" // ✅ Production
    ));
    configuration.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"));
    configuration.setAllowedHeaders(List.of("*"));
    configuration.setAllowCredentials(true);

    UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
    source.registerCorsConfiguration("/**", configuration);
    return source;
}
```

## 📝 Changements

1. ❌ **Retirer** `"http://localhost:8081"` (c'est le backend, pas une origine frontend)
2. ✅ **Ajouter** `"http://localhost:3001"` (frontend si 3000 est occupé)
3. ✅ **Garder** `"http://localhost:3000"` (frontend par défaut)

## 🚀 Après modification

1. Redémarre ton backend Spring Boot
2. Redémarre ton frontend Next.js (`npm run dev`)
3. Teste la connexion

## 🔍 Pourquoi ça bloque ?

Le navigateur envoie une requête depuis `http://localhost:3000` (ou 3001) vers `http://localhost:8081/connexion`. 
Le backend doit **autoriser l'origine** `http://localhost:3000` (ou 3001), pas `http://localhost:8081`.
