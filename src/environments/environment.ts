// URL base da API DevPath.Api.
// Use http://localhost:5096/api com o perfil "http" (dotnet run) ou
// https://localhost:7010/api com o perfil "https" (dotnet run --launch-profile https).
export const environment = {
  production: false,
  apiUrl: 'http://localhost:5096/api',
  // URL da GuiaTech API (consulta de informações e links de estudo por tecnologia).
  // Ex.: GET https://apiguiatech.ai.studio/api/tecnologia?nome=Python
  guiaTechApiUrl: 'https://apiguiatech.ai.studio/api/tecnologia',
};
