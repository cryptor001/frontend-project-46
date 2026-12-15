install:
	npm ci

test:
	npx vitest run

test-coverage:
	npx vitest run --coverage

lint:
	npx eslint .
