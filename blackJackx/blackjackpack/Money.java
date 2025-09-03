package blackjackpack;

import java.util.Scanner;

public class Money {

	static Scanner scan = new Scanner(System.in);
	public static int dollarAmount = 0;

	public static void enterMoney() { 

		System.out.println("Hello please enter some money");
		String valueString = scan.nextLine();
		dollarAmount = Integer.parseInt(valueString);

	}

}
