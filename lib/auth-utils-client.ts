import { createClient } from '@/utils/supabase/client';

export type infoUser = {
  full_name: string,
  first_name: string,
  last_name: string,
  email: string,
}

// To fetech the data for the Home page.
export async function dataForHomePage(): Promise<infoUser | null>{
  try{
    const supabase = createClient();
    const { data: { user }, error: userError } = await supabase.auth.getUser();
      if (user) {

          const finalData: infoUser = {
            full_name: user?.user_metadata.full_name || '',
            first_name: user?.user_metadata.first_name || '',
            last_name: user?.user_metadata.last_name || '',
            email: user?.email || '',
          };

          if ( userError){
            return null;
          }else {
            return finalData ;
          }

      }
  }catch (error){
    return null;
  }
  return null;
}

