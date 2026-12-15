import { describe, expect, it, vi } from 'vitest';
import { closeWebSocket, detachWebSocketHandlers, isWsClosable, isWsOpenOrConnecting } from './websocket.utils';

const createMockWebSocket = (readyState: number): WebSocket => {
  return {
    readyState,
    close: vi.fn(),
  } as unknown as WebSocket;
};

describe('Tests suite for websocket utilities', () => {
  describe.each([
    { name: 'isWsClosable', isOpenable: isWsClosable },
    { name: 'isWsOpenOrConnecting', isOpenable: isWsOpenOrConnecting },
  ])('$name', ({ isOpenable }) => {
    it.each`
      description           | ws                                           | expected
      ${'null'}             | ${null}                                      | ${false}
      ${'undefined'}        | ${undefined}                                 | ${false}
      ${'CONNECTING state'} | ${createMockWebSocket(WebSocket.CONNECTING)} | ${true}
      ${'OPEN state'}       | ${createMockWebSocket(WebSocket.OPEN)}       | ${true}
      ${'CLOSING state'}    | ${createMockWebSocket(WebSocket.CLOSING)}    | ${false}
      ${'CLOSED state'}     | ${createMockWebSocket(WebSocket.CLOSED)}     | ${false}
    `('should return $expected for $description', ({ ws, expected }) => {
      // act
      const result = isOpenable(ws);
      // assert
      expect(result).toBe(expected);
    });
  });

  describe('closeWebSocket', () => {
    it('should not throw for null', () => {
      // act
      // assert
      expect(() => closeWebSocket(null)).not.toThrow();
    });

    it('should not throw for undefined', () => {
      // act
      // assert
      expect(() => closeWebSocket(undefined)).not.toThrow();
    });

    it('should call close() on CONNECTING websocket', () => {
      // arrange
      const mockWs = createMockWebSocket(WebSocket.CONNECTING);
      // act
      closeWebSocket(mockWs);
      // assert
      expect(mockWs.close).toHaveBeenCalledOnce();
    });

    it('should call close() on OPEN websocket', () => {
      // arrange
      const mockWs = createMockWebSocket(WebSocket.OPEN);
      // act
      closeWebSocket(mockWs);
      // assert
      expect(mockWs.close).toHaveBeenCalledOnce();
    });

    it('should not call close() on CLOSING websocket', () => {
      // arrange
      const mockWs = createMockWebSocket(WebSocket.CLOSING);
      // act
      closeWebSocket(mockWs);
      // assert
      expect(mockWs.close).not.toHaveBeenCalled();
    });

    it('should not call close() on CLOSED websocket', () => {
      // arrange
      const mockWs = createMockWebSocket(WebSocket.CLOSED);
      // act
      closeWebSocket(mockWs);
      // assert
      expect(mockWs.close).not.toHaveBeenCalled();
    });

    it('should swallow errors thrown by close()', () => {
      // arrange
      const mockWs = createMockWebSocket(WebSocket.OPEN);
      (mockWs.close as ReturnType<typeof vi.fn>).mockImplementation(() => {
        throw new Error('WebSocket close error');
      });
      // act
      // assert
      expect(() => closeWebSocket(mockWs)).not.toThrow();
    });
  });
});

describe('detachWebSocketHandlers', () => {
  it('clears the four handlers', () => {
    // arrange
    const handlers = { onopen: vi.fn(), onmessage: vi.fn(), onerror: vi.fn(), onclose: vi.fn() };
    const ws = { ...handlers } as unknown as WebSocket;
    // act
    detachWebSocketHandlers(ws);
    // assert
    expect(ws).toEqual({ onopen: null, onmessage: null, onerror: null, onclose: null });
  });

  it.each([null, undefined])('ignores %s', (ws) => {
    // act
    const detach = () => detachWebSocketHandlers(ws);
    // assert
    expect(detach).not.toThrow();
  });
});
