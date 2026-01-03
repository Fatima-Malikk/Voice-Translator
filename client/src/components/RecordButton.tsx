import { Button, Box } from '@mui/material'

type RecordButtonProps ={
    startRecording: () => void;
    stopRecording: () => void;
}

export default function RecordButton({ startRecording, stopRecording}: RecordButtonProps) {
    return (
        <Box sx={{ 
            display: 'flex', 
            gap: '1.5rem',
            flexWrap: 'wrap',
            justifyContent: 'center',
            alignItems: 'center'
        }}>
            <Button 
                variant="contained" 
                onClick={startRecording}
                sx={{
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    color: 'white',
                    padding: '0.875rem 2.5rem',
                    fontSize: '1.1rem',
                    fontWeight: 600,
                    borderRadius: '50px',
                    textTransform: 'none',
                    boxShadow: '0 8px 24px rgba(102, 126, 234, 0.4)',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    '&:hover': {
                        background: 'linear-gradient(135deg, #764ba2 0%, #667eea 100%)',
                        transform: 'translateY(-4px) scale(1.05)',
                        boxShadow: '0 12px 32px rgba(102, 126, 234, 0.6)',
                    },
                    '&:active': {
                        transform: 'translateY(-2px) scale(1.02)',
                    }
                }}
            >
                🎤 Record
            </Button>
            <Button 
                variant="contained" 
                onClick={stopRecording}
                sx={{
                    background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                    color: 'white',
                    padding: '0.875rem 2.5rem',
                    fontSize: '1.1rem',
                    fontWeight: 600,
                    borderRadius: '50px',
                    textTransform: 'none',
                    boxShadow: '0 8px 24px rgba(240, 147, 251, 0.4)',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    '&:hover': {
                        background: 'linear-gradient(135deg, #f5576c 0%, #f093fb 100%)',
                        transform: 'translateY(-4px) scale(1.05)',
                        boxShadow: '0 12px 32px rgba(240, 147, 251, 0.6)',
                    },
                    '&:active': {
                        transform: 'translateY(-2px) scale(1.02)',
                    }
                }}
            >
                ⏹ Stop
            </Button>
        </Box>
    )
}