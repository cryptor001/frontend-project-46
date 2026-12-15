import _ from 'lodash';

const spacesCount = 4;
const leftShift = 2;

const makeIndent = (depth, isSign = false) => {
  const count = depth * spacesCount - (isSign ? leftShift : 0);
  return ' '.repeat(count);
};

const stringify = (value, depth) => {
  if (!_.isPlainObject(value)) {
    return `${value}`;
  }

  const lines = Object.entries(value).map(
    ([key, val]) => `${makeIndent(depth + 1)}${key}: ${stringify(val, depth + 1)}`,
  );

  return ['{', ...lines, `${makeIndent(depth)}}`].join('\n');
};

const stylish = (tree) => {
  const iter = (nodes, depth) => {
    const lines = nodes.flatMap((node) => {
      switch (node.type) {
        case 'nested':
          return `${makeIndent(depth)}${node.key}: {\n${iter(node.children, depth + 1)}\n${makeIndent(depth)}}`;
        case 'deleted':
          return `${makeIndent(depth, true)}- ${node.key}: ${stringify(node.value, depth)}`;
        case 'added':
          return `${makeIndent(depth, true)}+ ${node.key}: ${stringify(node.value, depth)}`;
        case 'unchanged':
          return `${makeIndent(depth)}${node.key}: ${stringify(node.value, depth)}`;
        case 'changed':
          return [
            `${makeIndent(depth, true)}- ${node.key}: ${stringify(node.oldValue, depth)}`,
            `${makeIndent(depth, true)}+ ${node.key}: ${stringify(node.newValue, depth)}`,
          ];
        default:
          throw new Error(`Unknown node type: '${node.type}'!`);
      }
    });

    return lines.join('\n');
  };

  return `{\n${iter(tree, 1)}\n}`;
};

export default stylish;
