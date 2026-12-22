FROM python:3.13-alpine
RUN adduser -D -u 10001 sternwarte && install -d -o sternwarte /data
COPY sternwarte /app/sternwarte
# The files keep the permissions of the checkout, which a strict umask on the host makes unreadable for others.
RUN chmod -R a+rX /app
ENV PYTHONPATH=/app PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1 STERNWARTE_DATA=/data STERNWARTE_BIND=0.0.0.0
USER 10001
VOLUME /data
EXPOSE 8080 8081
HEALTHCHECK --interval=60s --timeout=5s CMD wget -qO- http://127.0.0.1:8080/healthz || exit 1
ENTRYPOINT ["python", "-m", "sternwarte"]
CMD ["serve"]
