export const packages = [
  { id: 'nicolae', name: 'Mesaj de Crăciun', price: 45, duration: '~1 minut', description: 'O surpriză scurtă și dulce', features: ['Numele copilului, rostit de Moș', 'Fapta bună a copilului', 'Numele în Lista Cuminților', 'Video Full HD, cu descărcare'] },
  { id: 'standard', name: 'Standard', price: 69, duration: '~2 minute', description: 'Un strop în plus de magie', features: ['Numele și orașul copilului', 'Fapta bună și o încurajare de la Moș', 'O poză în cartea cea mare', 'Numele cu aur în Lista Cuminților', 'Video Full HD, cu descărcare'] },
  { id: 'premium', name: 'Premium', price: 79, duration: '~3 minute', description: 'Povestea completă de Crăciun', features: ['Tot ce include pachetul Standard', 'Până la 5 poze în cartea Moșului', 'Răspuns la scrisoare și 3 dorințe', 'Variantă verticală pentru telefon', 'Diplomă „Copil cuminte” și o corectură'] },
] as const;
export function orderTotal(base: number, siblings: number) {
  return base + Math.min(2, Math.max(0, Math.floor(siblings))) * 19;
}
