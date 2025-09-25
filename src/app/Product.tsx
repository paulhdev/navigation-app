import { ButtonIcon } from '@/components/ButtonIcon';
import { Header } from '@/components/Header';
import { Title } from '@/components/Title';
import { DrawerRoutesProps } from '@/routes/DrawerRoutes';
// import { StackRoutesProps } from '@/routes/StackRoutes';
// import { useRoute } from '@react-navigation/native';
import { View } from 'react-native';

// type RouteParams = BottomRoutesProps<'product'>;

// export function Product({ navigation }: StackRoutesProps<'product'>) {
export function Product({ navigation, route }: DrawerRoutesProps<'product'>) {
  // const { params } = useRoute<RouteParams['route']>();

  return (
    <View style={{ flex: 1, padding: 30, paddingTop: 45 }}>
      <Header>
        <ButtonIcon
          name={'circle-chevron-left'}
          onPress={() => navigation.goBack()}
        />
        {/* <Title>Product {params?.id}</Title> */}
        <Title>Product {route.params?.id}</Title>
      </Header>
    </View>
  );
}
