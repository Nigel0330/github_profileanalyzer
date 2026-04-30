import StatCard from './StatCard'

function ProfileCard({ user }) {
  return (
    <div className="bg-gray-900 rounded-xl p-6 border border-gray-800">
      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
        <img
          src={user.avatar_url}
          alt={user.login}
          className="w-24 h-24 rounded-full border-2 border-purple-500 flex-shrink-0"
        />
        <div className="flex-1 text-center sm:text-left">
          <h1 className="text-2xl font-bold text-white">
            {user.name || user.login}
          </h1>
          <a
            href={user.html_url}
            target="_blank"
            rel="noreferrer"
            className="text-purple-400 hover:underline text-sm"
          >
            @{user.login}
          </a>
          {user.bio && (
            <p className="text-gray-300 mt-2 text-sm leading-relaxed">{user.bio}</p>
          )}
          <div className="flex flex-wrap gap-4 mt-3 justify-center sm:justify-start text-sm text-gray-400">
            {user.location && (
              <span>{user.location}</span>
            )}
            {user.blog && (
              <a
                href={user.blog.startsWith('http') ? user.blog : 'https://' + user.blog}
                target="_blank"
                rel="noreferrer"
                className="text-purple-400 hover:underline"
              >
                Website
              </a>
            )}
            {user.twitter_username && (
              <a
                href={'https://twitter.com/' + user.twitter_username}
                target="_blank"
                rel="noreferrer"
                className="text-purple-400 hover:underline"
              >
                {'@' + user.twitter_username}
              </a>
            )}
            {user.company && (
              <span>{user.company}</span>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 mt-6">
        <StatCard label="Repositories" value={user.public_repos} />
        <StatCard label="Followers" value={user.followers} />
        <StatCard label="Following" value={user.following} />
      </div>
    </div>
  )
}

export default ProfileCard
