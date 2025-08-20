export default function AccountSetting() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="w-full max-w-md bg-white shadow rounded-lg p-6">
        <h2 className="text-lg font-semibold mb-4">Account Settings</h2>

        <div className="flex items-center gap-4 mb-4">
          <img
            src="https://i.pravatar.cc/100"
            alt="profile"
            className="w-16 h-16 rounded-full"
          />
          <div>
            <h3 className="font-semibold">Mark Doe</h3>
            <p className="text-sm text-gray-500">mark@gmail.com</p>
          </div>
        </div>

        <p className="text-gray-600 text-sm">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed diam
          nonumy eirmod tempor.
        </p>
      </div>
    </div>
  );
}
