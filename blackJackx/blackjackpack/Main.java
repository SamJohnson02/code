package blackjackpack;

public class Main {

	public static void main(String[] args) throws InterruptedException {
		
		BlackJackClass bj = new BlackJackClass();


		Money.enterMoney();
		
		bj.ask();
		bj.bet();

	}

}
