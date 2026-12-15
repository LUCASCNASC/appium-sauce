describe('Inicialização do aplicativo', () => {
  it('abre o catálogo de produtos', async () => {
    const productsTitle = await $('id=com.saucelabs.mydemoapp.android:id/productTV');

    await expect(productsTitle).toBeDisplayed();
    await expect(productsTitle).toHaveText('Products');
  });
});
