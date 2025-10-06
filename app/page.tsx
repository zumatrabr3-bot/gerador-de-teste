'use client'

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Copy, RefreshCw } from 'lucide-react';

export default function GeradorTesteManual() {
  const [usuario, setUsuario] = useState('');
  const [senha, setSenha] = useState('');
  const [valor, setValor] = useState('');
  const [linkPagamento, setLinkPagamento] = useState('');
  const [mensagemGerada, setMensagemGerada] = useState('');

  const gerarMensagem = () => {
    const mensagem = `☢️DADOS DE ACESSO:
⚙HD Player/Code: 333 ou 789
⚙Vertu Player/Code: 9370
⚙Easy Player/Code: 789
👤Usuário: ${usuario}
🔒Senha: ${senha}
🫦 Senha Adulto: 0000 ou 1234
⏱️ Validade: COMPLETO COM ADULTOS [1 HORA]

☢️ DADOS DE PAGAMENTO:👇
🍿 Plano: Mensal - 1 Tela
💰 Valor: ${valor}
💠 Link: ${linkPagamento}
✅Ativação Automática Pós Pagamento!`;

    setMensagemGerada(mensagem);
  };

  const copiarMensagem = () => {
    navigator.clipboard.writeText(mensagemGerada);
  };

  const limparCampos = () => {
    setUsuario('');
    setSenha('');
    setValor('');
    setLinkPagamento('');
    setMensagemGerada('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">
            Gerador de Teste Manual
          </h1>
          <p className="text-muted-foreground text-lg">
            Preencha os dados e gere sua mensagem automaticamente
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Formulário de entrada */}
          <Card className="shadow-lg">
            <CardHeader className="bg-primary text-primary-foreground">
              <CardTitle className="flex items-center gap-2">
                ⚙️ Dados para Preenchimento
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6 p-6">
              <div className="space-y-2">
                <Label htmlFor="usuario" className="text-foreground font-medium">
                  👤 Usuário
                </Label>
                <Input
                  id="usuario"
                  value={usuario}
                  onChange={(e) => setUsuario(e.target.value)}
                  placeholder="Digite o usuário"
                  className="border-2 border-border focus:border-primary"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="senha" className="text-foreground font-medium">
                  🔒 Senha
                </Label>
                <Input
                  id="senha"
                  value={senha}
                  onChange={(e) => setSenha(e.target.value)}
                  placeholder="Digite a senha"
                  className="border-2 border-border focus:border-primary"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="valor" className="text-foreground font-medium">
                  💰 Valor
                </Label>
                <Input
                  id="valor"
                  value={valor}
                  onChange={(e) => setValor(e.target.value)}
                  placeholder="Ex: R$ 15,00"
                  className="border-2 border-border focus:border-primary"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="link" className="text-foreground font-medium">
                  💠 Link de Pagamento
                </Label>
                <Input
                  id="link"
                  value={linkPagamento}
                  onChange={(e) => setLinkPagamento(e.target.value)}
                  placeholder="Cole seu link de pagamento"
                  className="border-2 border-border focus:border-primary"
                />
              </div>

              <div className="flex gap-3 pt-4">
                <Button
                  onClick={gerarMensagem}
                  className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
                  disabled={!usuario || !senha || !valor || !linkPagamento}
                >
                  ✨ Gerar Mensagem
                </Button>
                <Button
                  onClick={limparCampos}
                  variant="outline"
                  className="flex items-center gap-2"
                >
                  <RefreshCw size={16} />
                  Limpar
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Preview da mensagem */}
          <Card className="shadow-lg">
            <CardHeader className="bg-secondary text-secondary-foreground">
              <CardTitle className="flex items-center gap-2">
                📝 Mensagem Gerada
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              {mensagemGerada ? (
                <div className="space-y-4">
                  <Textarea
                    value={mensagemGerada}
                    readOnly
                    className="font-mono text-sm border-2 border-border bg-muted/50 resize-none h-80"
                  />
                  <Button
                    onClick={copiarMensagem}
                    className="w-full bg-accent hover:bg-accent/90 text-accent-foreground flex items-center gap-2"
                  >
                    <Copy size={16} />
                    📋 Copiar Mensagem
                  </Button>
                </div>
              ) : (
                <div className="text-center py-12 text-muted-foreground h-80 flex flex-col justify-center">
                  <div className="text-6xl mb-4">📝</div>
                  <p className="text-lg">
                    Preencha os campos ao lado e clique em "Gerar Mensagem"
                  </p>
                  <p className="text-sm mt-2">
                    Sua mensagem aparecerá aqui formatada
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Exemplo de uso */}
        <Card className="bg-muted/30 border-2 border-dashed border-muted-foreground/30">
          <CardHeader>
            <CardTitle className="text-muted-foreground flex items-center gap-2">
              💡 Como usar
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div>
                <h4 className="font-semibold text-foreground mb-2">📋 Passos:</h4>
                <ul className="space-y-1 text-muted-foreground">
                  <li>1. Preencha o usuário e senha</li>
                  <li>2. Digite o valor do plano</li>
                  <li>3. Cole seu link de pagamento</li>
                  <li>4. Clique em "Gerar Mensagem"</li>
                  <li>5. Copie e envie para o cliente</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-2">✨ Recursos:</h4>
                <ul className="space-y-1 text-muted-foreground">
                  <li>• Formatação automática</li>
                  <li>• Botão de copiar</li>
                  <li>• Validação de campos</li>
                  <li>• Interface responsiva</li>
                  <li>• Limpar campos rapidamente</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}