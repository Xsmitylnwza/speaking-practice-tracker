import java.util.Queue;

public class red_knight {

    public static void printShortestPath(
        int n,
        int i_start,
        int j_start,
        int i_end,
        int j_end
    ) {
        int[] dr = { -2, -2, 0, 2, 2, 0 };
        int[] dc = { -1, 1, 2, 1, -1, -2 };
        String[] moveNames = { "UL", "UR", "R", "LR", "LL", "L" };

        Queue<int[]> queue = new Q
    }

    public static void main(String[] args) {
        // Example 1:
        // Expected result after you implement the method:
        // A valid shortest path from (6, 6) to (0, 1), or "Impossible" if your logic says no path exists.
        printShortestPath(7, 6, 6, 0, 1);

        // Example 2:
        // Expected result after you implement the method:
        // A valid shortest path from (6, 1) to (0, 5), or "Impossible" if unreachable.
        printShortestPath(7, 6, 1, 0, 5);

        // Example 3:
        // Expected result after you implement the method:
        // Zero moves / empty path because start and end are the same.
        printShortestPath(7, 3, 3, 3, 3);

        // Example 4:
        // Expected result after you implement the method:
        // A shortest path from (0, 0) to (1, 1), or "Impossible" if unreachable.
        printShortestPath(7, 0, 0, 1, 1);
    }
}
