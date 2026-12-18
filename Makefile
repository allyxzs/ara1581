.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1581 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1581 demo
grafico:
	./bin/ara1581 grafico > assets/grafico.svg
serve:
	./bin/ara1581 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1581 grafico > /tmp/ara1581-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1581-grafico-check.svg
	./bin/ara1581 demo > /dev/null
	./bin/ara1581 build exemplo/complaint.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
