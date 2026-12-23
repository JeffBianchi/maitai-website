import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useToast } from '@/hooks/use-toast';
import { Trash2, LogOut, RefreshCw, Lock } from 'lucide-react';
import Layout from '@/components/Layout';
import { useTranslation } from 'react-i18next';

interface Message {
  id: number;
  name: string;
  email: string;
  company: string;
  message: string;
  created_at: string;
}

const AdminContacts = () => {
  const { t } = useTranslation();
  const [token, setToken] = useState<string | null>(localStorage.getItem('adminToken'));
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    if (token) {
      fetchMessages();
    }
  }, [token]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (response.ok) {
        setToken(data.token);
        localStorage.setItem('adminToken', data.token);
        toast({ title: 'Login realizado com sucesso' });
      } else {
        toast({ title: 'Erro no login', description: data.error, variant: 'destructive' });
      }
    } catch (error) {
      toast({ title: 'Erro de conexão', description: 'Não foi possível conectar ao servidor', variant: 'destructive' });
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    setToken(null);
    localStorage.removeItem('adminToken');
    setMessages([]);
  };

  const fetchMessages = async () => {
    if (!token) return;
    setLoading(true);
    try {
      const response = await fetch('/api/admin/messages', {
        headers: { 'Authorization': `Bearer ${token}` }
      });

      if (response.ok) {
        const data = await response.json();
        setMessages(data);
      } else {
        if (response.status === 401) {
          handleLogout();
          toast({ title: 'Sessão expirada', description: 'Por favor, faça login novamente', variant: 'destructive' });
        } else {
          toast({ title: 'Erro ao carregar mensagens', variant: 'destructive' });
        }
      }
    } catch (error) {
      toast({ title: 'Erro de conexão', variant: 'destructive' });
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm(t('pages.adminContacts.deleteConfirm'))) return;

    try {
      const response = await fetch(`/api/admin/messages/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });

      if (response.ok) {
        toast({ title: 'Mensagem excluída' });
        fetchMessages();
      } else {
        toast({ title: 'Erro ao excluir', variant: 'destructive' });
      }
    } catch (error) {
      toast({ title: 'Erro de conexão', variant: 'destructive' });
    }
  };

  if (!token) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background p-4">
        <Card className="w-full max-w-md border-primary/20">
          <CardHeader className="space-y-1">
            <CardTitle className="text-2xl font-bold flex items-center gap-2">
              <Lock className="w-6 h-6 text-primary" />
              {t('pages.adminContacts.loginTitle')}
            </CardTitle>
            <CardDescription>
              {t('pages.adminContacts.loginDesc')}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="username">{t('pages.adminContacts.username')}</Label>
                <Input
                  id="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">{t('pages.adminContacts.password')}</Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? t('common.loading', 'Carregando...') : t('pages.adminContacts.loginSubmit')}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <Layout
      title="Painel de Contatos"
      description="Gerenciamento de mensagens recebidas"
    >
      <div className="container mx-auto py-10 px-4">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-primary">{t('pages.adminContacts.title')}</h1>
          <div className="flex gap-2">
            <Button variant="outline" onClick={fetchMessages} disabled={loading}>
              <RefreshCw className={`w-4 h-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
              Atualizar
            </Button>
            <Button variant="destructive" onClick={handleLogout}>
              <LogOut className="w-4 h-4 mr-2" />
              Sair
            </Button>
          </div>
        </div>

        <Card>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t('pages.adminContacts.tableDate')}</TableHead>
                  <TableHead>{t('pages.adminContacts.tableName')}</TableHead>
                  <TableHead>{t('pages.adminContacts.tableEmail')}</TableHead>
                  <TableHead>{t('pages.adminContacts.tableCompany')}</TableHead>
                  <TableHead className="w-[40%]">{t('pages.adminContacts.tableMessage')}</TableHead>
                  <TableHead className="text-right">{t('pages.adminContacts.tableActions')}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {messages.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-10 text-muted-foreground">
                      Nenhuma mensagem encontrada.
                    </TableCell>
                  </TableRow>
                ) : (
                  messages.map((msg) => (
                    <TableRow key={msg.id}>
                      <TableCell className="whitespace-nowrap">
                        {new Date(msg.created_at).toLocaleString('pt-BR')}
                      </TableCell>
                      <TableCell>{msg.name}</TableCell>
                      <TableCell>{msg.email}</TableCell>
                      <TableCell>{msg.company || '-'}</TableCell>
                      <TableCell className="max-w-[300px] truncate" title={msg.message}>
                        {msg.message}
                      </TableCell>
                      <TableCell className="text-right">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="text-destructive hover:text-destructive/90 hover:bg-destructive/10"
                          onClick={() => handleDelete(msg.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
};

export default AdminContacts;
