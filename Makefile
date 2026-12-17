# ARA 1015 Monitor de Clima Urbano
.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara1015 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara1015 demo

grafico:
	./bin/ara1015 grafico assets/grafico.svg

serve:
	./bin/ara1015 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara1015 grafico /tmp/ara1015-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1015-grafico-check.svg
	./bin/ara1015 demo > /dev/null
	./bin/ara1015 clima exemplo/clima.json > /dev/null

clean:
	rm -rf node_modules dist
