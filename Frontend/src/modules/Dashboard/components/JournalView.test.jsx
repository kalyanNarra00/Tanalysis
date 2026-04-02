import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import React from 'react';
import JournalView from './JournalView';

describe('JournalView Component', () => {
    const mockProps = {
        trades: [],
        activeTimeframe: '7 days',
        setActiveTimeframe: vi.fn(),
        viewMode: 'list',
        setViewMode: vi.fn(),
        currentDate: new Date('2023-10-01'),
        goToPrevMonth: vi.fn(),
        goToNextMonth: vi.fn(),
        getDayTrades: vi.fn(() => []),
        getDayPnl: vi.fn(() => 0),
        calendarDays: [],
        weeks: [],
        monthName: 'October',
        currentYear: 2023,
        monthlyTrades: [],
        monthlyProfitableDays: 0,
        monthlyLossDays: 0,
        monthlyPnl: 0,
        currentPage: 1,
        totalPages: 1,
        handleLoadMore: vi.fn(),
        isLoading: false
    };

    it('renders "No trades found" when trades array is empty in list view', () => {
        render(<JournalView {...mockProps} />);
        expect(screen.getByText(/No trades found in this timeframe/i)).toBeInTheDocument();
    });

    it('renders trades in list view', () => {
        const propsWithTrades = {
            ...mockProps,
            trades: [
                { symbol: 'EURUSD', side: 'BUY', entryPrice: '1.0500', pnl: '50', riskReward: '2.0', status: 'CLOSED' }
            ]
        };
        render(<JournalView {...propsWithTrades} />);
        expect(screen.getByText('EURUSD')).toBeInTheDocument();
        expect(screen.getByText('+$50')).toBeInTheDocument();
    });

    it('renders calendar view when viewMode is calendar', () => {
        const calendarProps = { ...mockProps, viewMode: 'calendar' };
        render(<JournalView {...calendarProps} />);
        expect(screen.getByText('October 2023')).toBeInTheDocument();
        expect(screen.getByText('Trading Days')).toBeInTheDocument();
    });
});
