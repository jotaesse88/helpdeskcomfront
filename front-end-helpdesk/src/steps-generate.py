import datetime

def generate_steps(tasks: list[str], title: str = "PASSOS DE EXECUÇÃO") -> str:
    """
    Gera uma lista de passos numerados a partir de uma lista de tarefas (strings).

    Args:
        tasks: Uma lista de strings, onde cada string é uma tarefa/passo.
        title: O título a ser usado para a seção de passos.

    Returns:
        Uma string formatada contendo o título e os passos numerados.
    """
    output = f"\n--- {title.upper()} ---\n"
    
    # Validação de lista vazia
    if not tasks:
        output += "Nenhuma tarefa foi fornecida para gerar os passos.\n"
        return output

    # Geração dos passos numerados
    for index, task in enumerate(tasks, 1):
        output += f"PASSO {index}: {task}\n"
        
    output += f"\nData de Geração: {datetime.datetime.now().strftime('%Y-%m-%d %H:%M:%S')}\n"
    output += "---------------------------\n"
    
    return output

# --- Exemplo de Uso (Simulação do Commit ccee91f) ---
# Simulação das tarefas a serem processadas pelo gerador
tarefas_do_commit = [
    "Revisar o código do login.component.ts.",
    "Garantir a extração do token JWT do header 'Authorization' da resposta HTTP.",
    "Chamar a função 'authService.sucessfulLogin(token)' após a extração.",
    "Implementar o redirecionamento para a rota '/nav' com 'this.router.navigate(['/nav'])'.",
    "Verificar a compatibilidade do Node.js (v16 recomendado para Angular 12)."
]

# Geração e impressão dos passos
passos_gerados = generate_steps(tarefas_do_commit, "Checklist de Correção do Login")
print(passos_gerados)

# Exemplo de lista vazia para teste
# print(generate_steps([], "Teste de Lista Vazia"))