## Eroarea 1
- Pași: am apăsat „Ghid” din meniu.
- Observat: „Pagină inexistentă”.
- Așteptat: se deschide ghidul la /ghid.
- Fișier și cauză: App.jsx, linkul ducea la /ajutor.
- Modificare: to="/ghid".
- Retestare: ghidul se deschide.

## Eroarea 2
- Pași: am ales „Transport”, am scris „permis”, am apăsat „Resetează”.
- Observat: categoria rămânea selectată.
- Așteptat: se afișează toate cele 6 servicii.
- Fișier și cauză: Catalog.jsx, reset() nu reseta categoria.
- Modificare: am adăugat setCategory('').
- Retestare: apar toate cele 6 servicii.

## Eroarea 3
- Pași: am deschis fișa „Confirmarea domiciliului”.
- Observat: taxa „Nespecificată”.
- Așteptat: „Gratuit”.
- Fișier și cauză: Details.jsx, 0 era considerat fals.
- Modificare: condiția service.fee === 0.
- Retestare: apare „Gratuit”.

## Servicii favorite
- Componente: Favorites.jsx (nouă), App.jsx, Catalog.jsx.
- Stare: în App, cu useState, salvată în localStorage.
- Teste: am adăugat 2 servicii, am reîncărcat pagina și le-am eliminat.