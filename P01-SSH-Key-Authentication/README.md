
<div align="center">

# 🔐 P01 · SSH KEY AUTHENTICATION

### Public & Private Key Authentication

![SSH](https://img.shields.io/badge/SSH-8B5CF6?style=for-the-badge)
![Linux](https://img.shields.io/badge/Linux-FCC624?style=for-the-badge&logo=linux&logoColor=black)
![Security](https://img.shields.io/badge/Security-10B981?style=for-the-badge)

[Portfolio](https://laurasalasarrabal.github.io/) · [Network Security](../README.md)

</div>

---

## 01 · Descripción

Laboratorio de autenticación segura mediante pares de claves públicas y privadas.

El objetivo es comprender los fundamentos de la autenticación asimétrica y su aplicación en la administración de sistemas.

## 02 · Objetivos

- Comprender la función de las claves públicas y privadas.
- Estudiar la autenticación mediante SSH.
- Proteger las credenciales de acceso.
- Aplicar buenas prácticas de seguridad.
- Verificar el funcionamiento de la autenticación.

## 03 · Arquitectura conceptual

```mermaid
flowchart LR
    A[Cliente SSH] --> B[Autenticación]
    B --> C[Servidor Linux]
    D[Clave privada] -.-> A
    E[Clave pública autorizada] -.-> C

    style A fill:#312e81,color:#fff
    style B fill:#7c3aed,color:#fff
    style C fill:#2563eb,color:#fff
    style D fill:#1e293b,color:#fff
    style E fill:#047857,color:#fff
```

## 04 · Tecnologías

| Tecnología | Función |
| :--- | :--- |
| Linux | Sistema operativo |
| SSH | Administración remota segura |
| OpenSSH | Implementación del protocolo SSH |
| Criptografía asimétrica | Autenticación mediante claves |

## 05 · Documentación

La documentación y los archivos del laboratorio se incorporarán tras su revisión.

## 06 · Buenas prácticas

- No compartir claves privadas.
- Proteger las credenciales.
- Utilizar entornos de laboratorio autorizados.
- Revisar los archivos antes de publicarlos.

---

<div align="center">

**NETWORK SECURITY LAB · P01**

Systems · Networking · Security

</div>
