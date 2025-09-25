import { ButtonIcon } from '@/components/ButtonIcon';
import { Header } from '@/components/Header';
import { Title } from '@/components/Title';
import { DrawerRoutesProps } from '@/routes/DrawerRoutes';
import { View } from 'react-native';

export function Home({ navigation }: DrawerRoutesProps<'home'>) {
  return (
    <View style={{ flex: 1, padding: 30, paddingTop: 45 }}>
      <Header>
        <ButtonIcon
          name={'circle-chevron-right'}
          onPress={() =>
            navigation.navigate('product', {
              id: '1',
            })
          }
        />
        <Title>Home</Title>
        <ButtonIcon name={'menu'} onPress={() => navigation.toggleDrawer()} />
      </Header>
    </View>
  );
}
