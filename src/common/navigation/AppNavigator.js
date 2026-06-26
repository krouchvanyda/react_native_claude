import React from 'react';
import {View, StyleSheet} from 'react-native';
import AppText from '../components/AppText';
import {useSelector} from 'react-redux';
import {NavigationContainer, DefaultTheme} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/Ionicons';

import {colors, radius, spacing, typography, fonts} from '../theme';
import {selectIsAuthenticated} from '../../auth/authSlice';

// Screens
import LoginScreen from '../../auth/screens/LoginScreen';
import SignUpScreen from '../../auth/screens/SignUpScreen';
import ForgotPasswordScreen from '../../auth/screens/ForgotPasswordScreen';
import HomeScreen from '../../home/screens/HomeScreen';
import PostDetailScreen from '../../home/screens/PostDetailScreen';
import CategoryListScreen from '../../catalog/screens/CategoryListScreen';
import SearchResultsScreen from '../../catalog/screens/SearchResultsScreen';
import ProductDetailScreen from '../../productDetail/screens/ProductDetailScreen';
import CartScreen from '../../cart/screens/CartScreen';
import CheckoutScreen from '../../cart/screens/CheckoutScreen';
import ProfileScreen from '../../profile/screens/ProfileScreen';
import OrderHistoryScreen from '../../profile/screens/OrderHistoryScreen';
import SettingsScreen from '../../profile/screens/SettingsScreen';
import RecipeListScreen from '../../recipes/screens/RecipeListScreen';
import RecipeDetailScreen from '../../recipes/screens/RecipeDetailScreen';
import ShopIngredientsScreen from '../../recipes/screens/ShopIngredientsScreen';

import {selectCartCount} from '../../cart/cartSlice';

const Tab = createBottomTabNavigator();
const RootStack = createNativeStackNavigator();
const CatalogStack = createNativeStackNavigator();

// Ionicons line icons (react-native-vector-icons). Each tab uses the outline
// variant when inactive and the filled variant when active.
const TAB_ICONS = {
  Home: 'home',
  Catalog: 'bag-handle',
  Recipes: 'restaurant',
  Cart: 'cart',
  Profile: 'person',
};

function TabIcon({route, focused, color}) {
  const cartCount = useSelector(selectCartCount);
  const showBadge = route.name === 'Cart' && cartCount > 0;
  const base = TAB_ICONS[route.name] || 'ellipse';
  return (
    <View style={[styles.iconPill, focused && styles.iconPillActive]}>
      <View style={styles.iconInner}>
        <Icon name={focused ? base : `${base}-outline`} size={22} color={color} />
        {showBadge ? (
          <View style={styles.badge}>
            <AppText style={styles.badgeText}>
              {cartCount > 9 ? '9+' : cartCount}
            </AppText>
          </View>
        ) : null}
      </View>
    </View>
  );
}

// Catalog tab is itself a stack so Category browse and Search can push a shared
// results screen, and any product can open Product Detail in-tab.
function CatalogNavigator() {
  return (
    <CatalogStack.Navigator screenOptions={defaultStackOptions}>
      <CatalogStack.Screen
        name="Categories"
        component={CategoryListScreen}
        options={{headerShown: false}}
      />
      <CatalogStack.Screen
        name="SearchResults"
        component={SearchResultsScreen}
        options={{headerShown: false}}
      />
    </CatalogStack.Navigator>
  );
}

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({route}) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primaryContainer,
        tabBarInactiveTintColor: colors.onSurfaceVariant,
        tabBarStyle: styles.tabBar,
        tabBarLabelStyle: styles.tabLabel,
        tabBarItemStyle: styles.tabItem,
        tabBarIcon: ({focused, color}) => (
          <TabIcon route={route} focused={focused} color={color} />
        ),
      })}>
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen
        name="Catalog"
        component={CatalogNavigator}
        options={{tabBarLabel: 'Shop'}}
      />
      <Tab.Screen name="Recipes" component={RecipeListScreen} />
      <Tab.Screen name="Cart" component={CartScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

const defaultStackOptions = {
  headerStyle: {backgroundColor: colors.surface},
  headerShadowVisible: false,
  headerTintColor: colors.onSurface,
  headerTitleStyle: {...typography.headlineMd},
  contentStyle: {backgroundColor: colors.surface},
};

// React Navigation theme tuned to the ShopVibe surface.
const navTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: colors.surface,
    card: colors.surface,
    primary: colors.primaryContainer,
    text: colors.onSurface,
    border: colors.surfaceContainerHighest,
  },
};

export default function AppNavigator() {
  const isAuthenticated = useSelector(selectIsAuthenticated);

  return (
    <NavigationContainer theme={navTheme}>
      <RootStack.Navigator screenOptions={defaultStackOptions}>
        {!isAuthenticated ? (
          <>
            <RootStack.Screen
              name="Login"
              component={LoginScreen}
              options={{headerShown: false}}
            />
            <RootStack.Screen
              name="SignUp"
              component={SignUpScreen}
              options={{headerShown: false}}
            />
            <RootStack.Screen
              name="ForgotPassword"
              component={ForgotPasswordScreen}
              options={{headerShown: false}}
            />
          </>
        ) : (
          <>
            <RootStack.Screen
              name="MainTabs"
              component={MainTabs}
              options={{headerShown: false}}
            />
            <RootStack.Screen
              name="ProductDetail"
              component={ProductDetailScreen}
              options={{headerShown: false}}
            />
            <RootStack.Screen
              name="RecipeDetail"
              component={RecipeDetailScreen}
              options={{headerShown: false}}
            />
            <RootStack.Screen
              name="PostDetail"
              component={PostDetailScreen}
              options={{headerShown: false}}
            />
            {/* Full-screen product results pushed OVER the tabs (e.g. Home's
                "View All"), like PostDetail. Catalog's own tab-level
                SearchResults still lives inside the Catalog stack. */}
            <RootStack.Screen
              name="SearchResults"
              component={SearchResultsScreen}
              options={{headerShown: false}}
            />
            <RootStack.Screen
              name="Checkout"
              component={CheckoutScreen}
              options={{headerShown: false}}
            />
            <RootStack.Screen
              name="OrderHistory"
              component={OrderHistoryScreen}
              options={{headerShown: false}}
            />
            <RootStack.Screen
              name="Settings"
              component={SettingsScreen}
              options={{headerShown: false}}
            />
            <RootStack.Screen
              name="ShopIngredients"
              component={ShopIngredientsScreen}
              options={{headerShown: false}}
            />
          </>
        )}
      </RootStack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: colors.surfaceContainerLowest,
    borderTopColor: colors.surfaceContainerHighest,
    height: 72,
    paddingBottom: 10,
    paddingTop: 8,
  },
  tabItem: {
    paddingTop: 4,
  },
  tabLabel: {
    ...typography.caption,
    marginTop: 2,
  },
  // Rounded highlight behind the active tab icon (mockup look).
  iconPill: {
    minWidth: 56,
    height: 30,
    borderRadius: radius.full,
    paddingHorizontal: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconPillActive: {
    backgroundColor: colors.primaryContainerTint,
  },
  // Wraps just the glyph so the badge anchors to the icon, not the wide pill.
  iconInner: {
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: -7,
    right: -11,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    paddingHorizontal: 3,
    backgroundColor: colors.secondary,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.surfaceContainerLowest,
  },
  badgeText: {
    color: colors.onSecondary,
    fontSize: 9,
    lineHeight: 12,
    fontFamily: fonts.bold,
    includeFontPadding: false,
    textAlign: 'center',
  },
});
