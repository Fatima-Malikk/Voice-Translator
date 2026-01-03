import { List as MuiList, ListItem, Typography, Paper, Box } from '@mui/material'
import type { Transcript } from '../types/transcript'

type ListProps = {
    transcripts: Transcript[]
}

export default function List({ transcripts }: ListProps) {
    if (transcripts.length === 0) {
        return (
            <Box sx={{ 
                textAlign: 'center', 
                padding: '3rem',
                color: 'rgba(255, 255, 255, 0.6)'
            }}>
                <Typography variant="body1" sx={{ fontSize: '1.1rem' }}>
                    No translations yet. Start recording to see translations appear here!
                </Typography>
            </Box>
        )
    }

    return (
        <MuiList sx={{ 
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            padding: 0
        }}>
            {transcripts.map((transcript, index) => (
            <ListItem 
                key={transcript.id}
                sx={{ 
                    padding: 0,
                    animation: `slideIn 0.5s ease-out ${index * 0.1}s both`
                }}
            >
                <Paper
                    elevation={0}
                    sx={{
                        width: '100%',
                        padding: '1.5rem',
                        background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%)',
                        backdropFilter: 'blur(10px)',
                        borderRadius: '20px',
                        border: '1px solid rgba(255, 255, 255, 0.2)',
                        transition: 'all 0.3s ease',
                        '&:hover': {
                            transform: 'translateY(-4px)',
                            boxShadow: '0 12px 40px rgba(102, 126, 234, 0.3)',
                            border: '1px solid rgba(255, 255, 255, 0.3)',
                        }
                    }}
                >
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <Box>
                            <Typography 
                                variant="caption" 
                                sx={{ 
                                    color: 'rgba(255, 255, 255, 0.6)',
                                    fontSize: '0.75rem',
                                    fontWeight: 600,
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.1em',
                                    marginBottom: '0.5rem'
                                }}
                            >
                                Original
                            </Typography>
                            <Typography 
                                variant="h6" 
                                sx={{ 
                                    color: 'white',
                                    fontSize: '1.1rem',
                                    fontWeight: 500,
                                    lineHeight: 1.6
                                }}
                            >
                                {transcript.original}
                            </Typography>
                        </Box>
                        <Box sx={{ 
                            paddingTop: '1rem',
                            borderTop: '1px solid rgba(255, 255, 255, 0.1)'
                        }}>
                            <Typography 
                                variant="caption" 
                                sx={{ 
                                    color: 'rgba(255, 255, 255, 0.6)',
                                    fontSize: '0.75rem',
                                    fontWeight: 600,
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.1em',
                                    marginBottom: '0.5rem'
                                }}
                            >
                                Translated
                            </Typography>
                            <Typography 
                                variant="body1" 
                                sx={{ 
                                    color: transcript.translated === "Translating..." 
                                        ? 'rgba(139, 92, 246, 0.9)' 
                                        : 'rgba(255, 255, 255, 0.95)',
                                    fontSize: '1rem',
                                    fontWeight: transcript.translated === "Translating..." ? 400 : 500,
                                    lineHeight: 1.6,
                                    fontStyle: transcript.translated === "Translating..." ? 'italic' : 'normal',
                                    position: 'relative',
                                    '&::after': transcript.translated === "Translating..." ? {
                                        content: '"..."',
                                        animation: 'dots 1.5s steps(4, end) infinite'
                                    } : {}
                                }}
                            >
                                {transcript.translated}
                            </Typography>
                        </Box>
                    </Box>
                </Paper>
            </ListItem>
        ))}
        <style>{`
            @keyframes slideIn {
                from {
                    opacity: 0;
                    transform: translateX(-20px);
                }
                to {
                    opacity: 1;
                    transform: translateX(0);
                }
            }
            @keyframes dots {
                0%, 20% { content: '""'; }
                40% { content: '"."'; }
                60% { content: '".."'; }
                80%, 100% { content: '"..."'; }
            }
        `}</style>
    </MuiList>
    );
}