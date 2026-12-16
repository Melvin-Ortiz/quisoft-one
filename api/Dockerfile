# Imagen de la API. Se construye desde la raíz del repositorio:
#   docker build -f api/Dockerfile -t quisoft-api .
FROM mcr.microsoft.com/dotnet/sdk:10.0 AS construir
WORKDIR /repo
COPY contenido contenido
COPY api/Directory.Build.props api/Directory.Packages.props api/QuisoftOne.slnx api/
COPY api/src api/src
RUN dotnet publish api/src/QuisoftOne.Api -c Release -o /salida

FROM mcr.microsoft.com/dotnet/aspnet:10.0
WORKDIR /app
COPY --from=construir /salida .
ENV ASPNETCORE_URLS=http://+:8080
USER $APP_UID
EXPOSE 8080
ENTRYPOINT ["dotnet", "QuisoftOne.Api.dll"]
