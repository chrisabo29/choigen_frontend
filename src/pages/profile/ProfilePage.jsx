import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import Button from '../../components/common/Button.jsx'
import FormField from '../../components/common/FormField.jsx'
import QueryContent from '../../components/common/QueryContent.jsx'
import { useApiForm } from '../../hooks/useApiForm.js'
import { queryKeys } from '../../query/queryKeys.js'
import { changePasswordSchema, updateProfileSchema } from '../../schemas/userSchema.js'
import { logout } from '../../services/authService.js'
import { changePassword, getProfile, updateProfile } from '../../services/userService.js'
import { useAuthStore } from '../../stores/authStore.js'

function ProfileForms({ user, queryKey }) {
  const navigate = useNavigate()
  const cache = useQueryClient()
  const update = useApiForm(updateProfileSchema, updateProfile, (data) => cache.setQueryData(queryKey, data))
  const password = useApiForm(changePasswordSchema, changePassword, () => navigate('/login', { replace: true }))
  const signOut = useMutation({ mutationFn: logout, onSuccess: () => navigate('/login', { replace: true }) })

  return (
    <>
      <div className="profile-page__forms">
        <form noValidate onSubmit={update.form.handleSubmit(update.submit)}>
          <h2>Thông tin tài khoản</h2>
          <FormField label="Email" type="email" value={user.email} readOnly />
          <FormField label="Họ và tên" defaultValue={user.full_name} autoComplete="name" {...update.input('full_name')} />
          {update.form.formState.errors.root?.server && <p className="ui-error" role="alert">{update.form.formState.errors.root.server.message}</p>}
          {update.form.formState.isSubmitSuccessful && !update.form.formState.errors.root && <p className="ui-hint ui-success" role="status">Đã lưu thay đổi.</p>}
          <Button type="submit" disabled={update.form.formState.isSubmitting}
            aria-busy={update.form.formState.isSubmitting}>Lưu thay đổi</Button>
        </form>
        <form noValidate onSubmit={password.form.handleSubmit(password.submit)}>
          <h2>Đổi mật khẩu</h2>
          <FormField label="Mật khẩu hiện tại" type="password" autoComplete="current-password" {...password.input('currentPassword')} />
          <FormField label="Mật khẩu mới" type="password" autoComplete="new-password" {...password.input('newPassword')} />
          {password.form.formState.errors.root?.server && <p className="ui-error" role="alert">{password.form.formState.errors.root.server.message}</p>}
          <Button type="submit" disabled={password.form.formState.isSubmitting}
            aria-busy={password.form.formState.isSubmitting}>Đổi mật khẩu</Button>
        </form>
      </div>
      {signOut.isError && <p className="ui-error" role="alert">{signOut.error.message}</p>}
      <div className="profile-page__sign-out">
        <Button variant="outline" disabled={signOut.isPending} aria-busy={signOut.isPending} onClick={() => signOut.mutate()}>Đăng xuất</Button>
      </div>
    </>
  )
}

export default function ProfilePage() {
  const session = useAuthStore((state) => state.sessionVersion)
  const queryKey = queryKeys.profile(session)
  const query = useQuery({ queryKey, queryFn: ({ signal }) => getProfile(signal) })
  return <div className="site-container"><section className="profile-page">
    <h1>Hồ sơ</h1>
    <QueryContent query={query}>{(user) => <ProfileForms user={user} queryKey={queryKey} />}</QueryContent>
  </section></div>
}
