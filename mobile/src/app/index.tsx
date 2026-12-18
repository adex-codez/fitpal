import { Ionicons } from "@react-native-vector-icons/ionicons/static";
import { Button, Card, Chip, Typography, useThemeColor } from "heroui-native";
import type { JSX } from "react";
import { ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useCSSVariable } from "uniwind";

export default function HomeScreen(): JSX.Element {
  const insets = useSafeAreaInsets();
  const foreground = useThemeColor("foreground");
  const success = useThemeColor("success");
  const rewardVariable = useCSSVariable("--color-reward");
  const reward = typeof rewardVariable === "string" ? rewardVariable : undefined;

  return (
    <View className="flex-1 bg-background">
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingTop: insets.top + 24, paddingBottom: insets.bottom + 32 }}
      >
        <View className="gap-7 px-5">
          <View className="flex-row items-center justify-between">
            <View>
              <Typography.Paragraph className="text-sm text-muted">
                Good morning
              </Typography.Paragraph>
              <Typography.Paragraph className="text-base font-semibold text-foreground">
                Rae
              </Typography.Paragraph>
            </View>
            <View className="flex-row items-center gap-3">
              <Ionicons name="notifications-outline" size={22} color={foreground} />
              <View className="h-11 w-11 items-center justify-center rounded-full bg-accent">
                <Typography.Paragraph className="font-bold text-accent-foreground">
                  R
                </Typography.Paragraph>
              </View>
            </View>
          </View>

          <View className="gap-2">
            <Typography.Heading
              type="h1"
              className="font-display text-4xl leading-tight text-foreground"
            >
              Interval day. Hold the pace.
            </Typography.Heading>
            <Typography.Paragraph className="text-base text-muted">
              Six rounds of 400 meters at threshold pace. Walk 90 seconds between rounds.
            </Typography.Paragraph>
          </View>

          <Card className="gap-5">
            <View className="flex-row items-start justify-between gap-3">
              <View>
                <Typography.Paragraph className="text-sm text-muted">
                  Average split
                </Typography.Paragraph>
                <Typography className="font-display text-6xl leading-none text-foreground">
                  4:32
                </Typography>
                <Typography.Paragraph className="text-sm text-muted">per km</Typography.Paragraph>
              </View>
              <View className="items-end gap-2">
                <Chip size="sm" variant="soft" color="success">
                  <Ionicons name="flame-outline" size={14} color={success} />
                  <Chip.Label>12 day streak</Chip.Label>
                </Chip>
                <Chip size="sm" variant="soft" color="accent">
                  <Ionicons name="water-outline" size={14} color={reward} />
                  <Chip.Label>Recovery 88%</Chip.Label>
                </Chip>
              </View>
            </View>

            <View className="flex-row items-center gap-2">
              <Chip size="sm" variant="secondary" color="default">
                <Chip.Label>6 rounds</Chip.Label>
              </Chip>
              <Chip size="sm" variant="secondary" color="default">
                <Chip.Label>400 m</Chip.Label>
              </Chip>
              <Button className="ml-auto" size="md">
                <Button.Label>Start workout</Button.Label>
              </Button>
            </View>
          </Card>

          <View className="flex-row gap-3">
            <Card className="flex-1 gap-1">
              <Typography.Paragraph className="text-sm text-muted">Calories</Typography.Paragraph>
              <Typography className="font-display text-3xl text-foreground">480</Typography>
              <Typography.Paragraph className="text-xs text-health">
                kcal today
              </Typography.Paragraph>
            </Card>
            <Card className="flex-1 gap-1">
              <Typography.Paragraph className="text-sm text-muted">
                Streak bonus
              </Typography.Paragraph>
              <Typography className="font-display text-3xl text-foreground">+2</Typography>
              <Typography.Paragraph className="text-xs text-reward-ink">
                days banked
              </Typography.Paragraph>
            </Card>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
