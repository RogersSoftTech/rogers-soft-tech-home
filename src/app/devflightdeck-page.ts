import { Component, inject } from '@angular/core';
import { Analytics } from './analytics';
import { ProductPlans, type Plan } from './product-plans';

/**
 * Examples of the DevFlightDeck app. The pictures are its real screens with made-up data: never use a real company's
 * servers, repositories or tokens in them. Keep the tool list in step with the app's own menu.
 */
@Component({
  selector: 'app-devflightdeck-page',
  templateUrl: './devflightdeck-page.html',
  styleUrl: './devflightdeck-page.css',
  imports: [ProductPlans],
})
export class DevFlightDeckPage {
  private readonly analytics = inject(Analytics);
  /** The app's build publishes its newest installer under this fixed name. */
  protected readonly downloadUrl =
    'https://github.com/RogersSoftTech/downloads/releases/download/devflightdeck/DevFlightDeck-Setup.exe';

  protected count(action: 'demo' | 'download'): void {
    this.analytics.event('cta_click', { cta: `dev_tools_${action}`, location: 'intro' });
  }

  protected readonly plans: readonly Plan[] = [
    {
      name: 'Free',
      price: '$0',
      terms: 'No account needed',
      features: [
        'JWT Decoder, JSON Compare, and Converters',
        'Capacity Planner',
        'Kill Process, Remote Desktop, SSH Connect, and shortcuts to Windows settings',
      ],
    },
    {
      name: 'Pro',
      price: '$39',
      terms: 'One payment for one person, with a year of updates',
      features: [
        'Everything in Free',
        'Code search across GitHub and Bitbucket, with package versions',
        'API requests, access tokens, and load tests',
        'Repo Git Actions',
        'Server and admin account tools, with saved passwords',
      ],
    },
    {
      name: 'Business',
      price: '$49 a year',
      terms: 'For each person, from 3 people',
      features: [
        'Everything in Pro',
        'One setup to share with the team: environments, servers, and repositories, never passwords',
        'Every update while you subscribe',
        'Support by email',
      ],
    },
  ];

  protected readonly examples = [
    {
      title: 'Find who still uses an old package',
      text: 'Search all of your organization’s GitHub and Bitbucket repositories at once. Here it lists the projects on a version of Newtonsoft.Json below 13.0.3, with the team that owns each one. The results are also saved as a CSV file.',
      image: '/devflightdeck-search.webp',
      alt: 'Code search results: five projects with their repository, file, package version and owning team.',
      height: 484,
    },
    {
      title: 'Load test an endpoint',
      text: 'Send many requests at the same time and see how quickly they are answered, from the fastest to the slowest. If the address looks like production, the app warns you and asks whether you have permission first.',
      image: '/devflightdeck-load.webp',
      alt: 'A load test of 200 requests, 10 at a time, with its success count and response times.',
      height: 1608,
    },
    {
      title: 'Call an API',
      text: 'Choose an environment and send a request. The app can sign in for you with a token, and shows the response in a readable layout.',
      image: '/devflightdeck-api.webp',
      alt: 'An API request to a development environment and the JSON order it returned.',
      height: 1306,
    },
    {
      title: 'Plan for more traffic',
      text: 'Enter what you know about a service to see what runs out first as traffic grows: CPU, memory, or the database. It also estimates how many instances you need.',
      image: '/devflightdeck-capacity.webp',
      alt: 'The capacity planner showing that CPU runs out first, at about 500 requests per second.',
      height: 1640,
    },
    {
      title: 'Compare two JSON documents',
      text: 'Paste two versions of a configuration or response to list every value that was changed, added, or removed.',
      image: '/devflightdeck-json.webp',
      alt: 'Two JSON documents side by side, and a table of the four differences between them.',
      height: 1470,
    },
    {
      title: 'Look inside a sign-in token',
      text: 'Paste a JWT to see what it contains and when it expires. The token never leaves your computer.',
      image: '/devflightdeck-jwt.webp',
      alt: 'A decoded token with its issue and expiry times, contents and header.',
      height: 1646,
    },
  ];

  protected readonly groups = [
    {
      name: 'Everyday',
      tools: [
        {
          name: 'Repo Git Actions',
          text: 'Moves your changes to a new branch, pushes it, and opens the pull request page.',
        },
        { name: 'Generate Bearer Tokens', text: 'Gets an access token and copies it for you.' },
        {
          name: 'Create Windows Credentials',
          text: 'Saves your admin sign-in for a list of servers.',
        },
      ],
    },
    {
      name: 'Repository search',
      tools: [
        { name: 'GitHub Code Search', text: 'Searches a whole GitHub organization.' },
        { name: 'Bitbucket Code Search', text: 'Searches a whole Bitbucket workspace.' },
        { name: 'Combined Repo Search', text: 'Searches both and merges the results.' },
      ],
    },
    {
      name: 'APIs',
      tools: [
        { name: 'API Request', text: 'Calls an endpoint and shows the response.' },
        { name: 'Load Test Endpoint', text: 'Measures response times under load.' },
      ],
    },
    {
      name: 'System',
      tools: [
        { name: 'Kill Process', text: 'Stops whatever is using a local port.' },
        {
          name: 'IIS App Pool Check',
          text: 'Shows whether app pools are running on your servers.',
        },
        { name: 'Run As Admin Account', text: 'Starts a program under another account.' },
        { name: 'SSH Connect', text: 'Opens a terminal connected to a saved server.' },
      ],
    },
    {
      name: 'Planning and data',
      tools: [
        { name: 'Capacity Planner', text: 'Estimates how much traffic a system can handle.' },
        { name: 'JWT Decoder', text: 'Shows what is inside a token.' },
        { name: 'JSON Compare', text: 'Lists the differences between two documents.' },
        { name: 'Converters', text: 'Base64, URLs, timestamps, and GUIDs.' },
      ],
    },
  ];
}
