
import { defineConfig } from 'orval';

export default defineConfig({
  api: {
    input: 'http://localhost:8080/v3/api-docs',
    output: {
      target: './src/lib/api/generated.ts',
      client: 'react-query',
      mode: 'tags-split',
      prettier: true,
      override: {
        mutator: {
          path: './src/lib/axios.ts',
          name: 'backendApi',
        },
      },
    },
  },
});
