import { getLinkType, getLinkLabel } from '../link-utils'

describe('getLinkType', () => {
  it('identifies an archived page by its host, not the original URL', () => {
    expect(getLinkType('https://web.archive.org/web/20210731055935/https://github.com/')).toBe('archive')
  })

  describe('getLinkType_whenGitHubUrl_thenReturnsGithub', () => {
    it.each([
      ['https://github.com/user/repo'],
      ['http://github.com/user/repo'],
      ['https://www.github.com/user'],
      ['https://GITHUB.COM/user'],
    ])('should return "github" for URL: %s', (url) => {
      // Arrange
      // URL provided via parameter

      // Act
      const result = getLinkType(url)

      // Assert
      expect(result).toBe('github')
    })
  })

  describe('getLinkType_whenLinkedInUrl_thenReturnsLinkedin', () => {
    it.each([
      ['https://linkedin.com/in/username'],
      ['https://www.linkedin.com/company/test'],
      ['http://LINKEDIN.COM/posts/123'],
    ])('should return "linkedin" for URL: %s', (url) => {
      // Arrange
      // URL provided via parameter

      // Act
      const result = getLinkType(url)

      // Assert
      expect(result).toBe('linkedin')
    })
  })

  describe('getLinkType_whenYouTubeUrl_thenReturnsYoutube', () => {
    it.each([
      ['https://youtube.com/watch?v=123'],
      ['https://www.youtube.com/channel/ABC'],
      ['https://youtu.be/123'],
      ['http://YOUTU.BE/video'],
    ])('should return "youtube" for URL: %s', (url) => {
      // Arrange
      // URL provided via parameter

      // Act
      const result = getLinkType(url)

      // Assert
      expect(result).toBe('youtube')
    })
  })

  describe('getLinkType_whenNpmUrl_thenReturnsNpm', () => {
    it.each([
      ['https://npmjs.com/package/test'],
      ['https://www.npmjs.com/package/test'],
      ['https://npm.im/package-name'],
    ])('should return "npm" for URL: %s', (url) => {
      // Arrange
      // URL provided via parameter

      // Act
      const result = getLinkType(url)

      // Assert
      expect(result).toBe('npm')
    })
  })

  describe('getLinkType_whenPubDevUrl_thenReturnsPubdev', () => {
    it.each([
      ['https://pub.dev/packages/test'],
      ['https://www.pub.dev/publishers/test'],
    ])('should return "pubdev" for URL: %s', (url) => {
      // Arrange
      // URL provided via parameter

      // Act
      const result = getLinkType(url)

      // Assert
      expect(result).toBe('pubdev')
    })
  })

  describe('getLinkType_whenUnknownUrl_thenReturnsGeneric', () => {
    it.each([
      ['https://example.com'],
      ['https://mywebsite.org'],
      ['https://random-domain.io/page'],
      ['ftp://files.server.com'],
    ])('should return "generic" for URL: %s', (url) => {
      // Arrange
      // URL provided via parameter

      // Act
      const result = getLinkType(url)

      // Assert
      expect(result).toBe('generic')
    })
  })

  describe('getLinkType_whenInvalidUrl_thenReturnsGeneric', () => {
    it.each([
      ['not-a-url'],
      [''],
      ['just-text'],
      ['github.com/no-protocol'],
    ])('should return "generic" for invalid URL: %s', (url) => {
      // Arrange
      // URL provided via parameter

      // Act
      const result = getLinkType(url)

      // Assert
      expect(result).toBe('generic')
    })
  })

  describe('getLinkType_whenMaliciousUrl_thenReturnsGeneric', () => {
    it.each([
      ['https://evil.com/github.com/fake'],
      ['https://notgithub.com'],
      ['https://github.com.evil.com'],
      ['https://linkedin.com.attacker.net'],
      ['https://fakeyoutube.com'],
      ['https://evil.com?redirect=https://github.com'],
    ])('should return "generic" for malicious URL: %s', (url) => {
      // Arrange
      // URL provided via parameter

      // Act
      const result = getLinkType(url)

      // Assert
      expect(result).toBe('generic')
    })
  })
})

describe('getLinkLabel', () => {
  describe('getLinkLabel_whenKnownType_thenReturnsCorrectLabel', () => {
    it.each([
      ['github', 'GitHub'],
      ['linkedin', 'LinkedIn'],
      ['youtube', 'YouTube'],
      ['npm', 'npm'],
      ['pubdev', 'pub.dev'],
      ['archive', 'Archived source'],
      ['generic', 'Link'],
    ] as const)('should return %s for type %s', (type, expected) => {
      // Arrange
      // Type provided via parameter

      // Act
      const result = getLinkLabel(type)

      // Assert
      expect(result).toBe(expected)
    })
  })
})
