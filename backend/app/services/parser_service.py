import ast


class ASTVisitor(ast.NodeVisitor):

    def __init__(self):
        self.classes = []
        self.methods = []
        self.functions = []
        self.current_class = None

    def visit_ClassDef(self, node):
        self.classes.append({
            "name": node.name,
            "startLine": node.lineno,
            "endLine": getattr(node, "end_lineno", node.lineno)
        })

        previous_class = self.current_class
        self.current_class = node.name

        self.generic_visit(node)

        self.current_class = previous_class

    def visit_FunctionDef(self, node):

        data = {
            "name": node.name,
            "startLine": node.lineno,
            "endLine": getattr(node, "end_lineno", node.lineno)
        }

        if self.current_class:
            data["className"] = self.current_class
            self.methods.append(data)
        else:
            self.functions.append(data)

        self.generic_visit(node)

    def visit_AsyncFunctionDef(self, node):
        self.visit_FunctionDef(node)


class ParserService:

    @staticmethod
    def parse(source_code: str, file_path: str):

        tree = ast.parse(source_code)

        visitor = ASTVisitor()
        visitor.visit(tree)

        return {
            "filePath": file_path,
            "fileName": file_path.split("/")[-1],
             "sourceCode": source_code,
            "classes": visitor.classes,

            "methods": visitor.methods,
            "functions": visitor.functions,
            "classCount": len(visitor.classes),
            "methodCount": len(visitor.methods),
            "functionCount": len(visitor.functions)
        }