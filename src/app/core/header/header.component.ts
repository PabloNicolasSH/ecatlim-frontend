import {Component, effect, HostListener, inject, OnDestroy, OnInit, signal, ViewChild} from '@angular/core';
import {MenuItem} from 'primeng/api';
import {AuthService} from '../auth/auth.service';
import {Button} from 'primeng/button';
import {OverlayBadge} from 'primeng/overlaybadge';
import {Router, RouterLink} from '@angular/router';
import {Drawer} from 'primeng/drawer';
import {Popover} from 'primeng/popover';
import {Avatar} from 'primeng/avatar';
import {PanelMenu} from 'primeng/panelmenu';
import {Divider} from 'primeng/divider';
import {LoggedUserDataService} from '../auth/logged-user-data-service';
import {ChatService} from '../../shared/services/chat.service';
import {WebsocketService} from '../../shared/services/websocket.service';
import {Subscription} from 'rxjs';
import {User} from '../../shared/models/user.model';
import {Notification} from '../../shared/models/notification.model';
import {NotificationService} from '../../shared/services/notification.service';
import {DatePipe} from '@angular/common';
import {Role} from '../../shared/models/role.model';
import {RoleNamePipe} from '../../shared/pipes/role-name.pipe';
import {OnboardingService} from '../onboarding/onboarding.service';

@Component({
  selector: 'app-header',
  imports: [
    Button,
    OverlayBadge,
    RouterLink,
    Drawer,
    Popover,
    Avatar,
    PanelMenu,
    Divider,
    DatePipe,
    RoleNamePipe
  ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent implements OnInit, OnDestroy {

  protected readonly chatService = inject(ChatService);
  protected readonly websocketService = inject(WebsocketService);
  protected readonly notificationService = inject(NotificationService);
  private notificationSub?: Subscription;
  protected readonly authService = inject(AuthService);
  protected readonly router = inject(Router);
  protected readonly loggedUserDataService = inject(LoggedUserDataService);
  protected readonly onboardingService = inject(OnboardingService);

  constructor() {
    effect(() => {
      this.sidebarVisible = this.onboardingService.menuOpen();
    });
  }

  @ViewChild('op') op!: Popover;

  user!: User;
  avatarUrl: any = null;
  sidebarVisible: boolean = false;

  windowWidth = signal(window.innerWidth);
  messages = signal(["¿Vienes al curso de Agosto?"]);

  sidebarMenu!: MenuItem[];
  unreadChats: number = 0;

  ngOnInit() {
    const savedMe = localStorage.getItem('me');
    if (savedMe) {
      this.user = JSON.parse(savedMe);
    }
    this.loggedUserDataService.avatarUrl$.subscribe(url => this.avatarUrl = url);
    this.createSidebarMenu();
    this.chatService.unreadChats$.subscribe(count => this.unreadChats = count);
    this.chatService.refreshUnreadChats();
    this.notificationSub = this.websocketService.getNotifications()
      .subscribe(notification => this.chatService.markChatUnread(notification.chatId));
    this.notificationService.init();
  }

  ngOnDestroy() {
    this.notificationSub?.unsubscribe();
    this.notificationService.reset();
  }

  @HostListener('window:resize', ['$event'])
  onResize() {
    this.windowWidth.set(window.innerWidth);
  }

  openMessages() {
    console.log('Abriendo chat...');
  }

  toggleNotifications(event?: any) {
    this.op.toggle(event)
  }

  handleNotifyClick(notify: Notification) {
    this.notificationService.markAsRead(notify);
    this.op.hide();
    if (notify.link) {
      this.router.navigateByUrl(notify.link);
    }
  }

  deleteNotification(event: Event, notify: Notification) {
    event.stopPropagation();
    this.notificationService.deleteNotification(notify);
  }

  markAllAsRead() {
    this.notificationService.markAllAsRead();
  }

  protected notificationIcon(notify: Notification): string {
    switch (notify.type) {
      case 'ACTIVITY_ASSIGNED':
        return 'pi pi-clipboard';
      case 'EVENT_PUBLISHED':
        return 'pi pi-calendar';
      case 'STAGE_CERTIFICATE_SENT':
        return 'pi pi-verified';
      case 'NEWS_PUBLISHED':
        return 'pi pi-megaphone';
      case 'RECOGNITION_ANSWERED':
        return 'pi pi-check-circle';
      case 'PENDING_USER_REQUESTS':
        return 'pi pi-user-plus';
      default:
        return 'pi pi-file-check';
    }
  }

  onMenuClick() {
    this.sidebarVisible = !this.sidebarVisible;
  }

  userFirstLetter() {
    const name = this.user.profile?.name || this.user.email;
    return name.at(0);
  }

  private createSidebarMenu() {
    this.sidebarMenu = [
      {
        label: 'Inicio',
        icon: "pi pi-home",
        command: () => {
          this.router.navigateByUrl('/app/home');
          this.sidebarVisible = false;
        }
      },
      {
        label: 'Información General',
        icon: "pi pi-info-circle",
        command: () => {
          this.router.navigateByUrl('/app/informacion-general');
          this.sidebarVisible = false;
        }
      },
      {
        label: 'Calendario de la Escuela',
        icon: "pi pi-calendar",
        command: () => {
          this.router.navigateByUrl('/app/calendario');
          this.sidebarVisible = false;
        }
      },
      {
        label: 'La Biblioteca',
        icon: "pi pi-bookmark",
        command: () => {
          this.router.navigateByUrl('/app/biblioteca');
          this.sidebarVisible = false;
        }
      }
    ];

    this.sidebarMenu.push({
      label: 'Guía de inicio y logros',
      icon: "pi pi-question-circle",
      command: () => {
        this.sidebarVisible = false;
        this.onboardingService.openHub();
      }
    });

    if (this.user?.roles.includes(Role.STUDENT)) {
      this.addStudentOptions();
    }

    if (this.user?.roles.includes(Role.HEAD_OF_EDUCATION)){
      this.addHeadEducationOptions();
    }

    const educationRoles = [Role.EVENT_DIRECTOR, Role.MANAGEMENT, Role.MANAGER_DIRECTOR, Role.TRAINER];
    if (this.user?.roles.some(role => educationRoles.includes(role))) {
      this.addEducationOptions();
    }

    if (this.user?.roles.includes(Role.ADMIN)) {
      this.addAdminOptions();
    }
  }

  private addStudentOptions() {
    this.sidebarMenu.push({
      label: 'Mi formación',
      items: [
        {
          label: 'Mi Progreso', icon: 'pi pi-graduation-cap', command: () => {
            this.router.navigateByUrl('/app/mi-ruta-formacion');
            this.sidebarVisible = false;
          }
        }
      ]
    })
  }

  private addHeadEducationOptions() {
    this.sidebarMenu.push({
      label: 'Responsable de Formación', icon: 'pi pi-th-large', command: () => {
        this.router.navigateByUrl('/app/responsable-formacion');
        this.sidebarVisible = false;
      }
    });
  }

  private addEducationOptions() {
    this.sidebarMenu.push(
      {
        label: 'Formación', icon: "pi pi-graduation-cap", command: () => {
          this.router.navigateByUrl('/app/formacion');
          this.sidebarVisible = false;
        }}
    );
  }

  private addAdminOptions() {
    this.sidebarMenu.push({
      label: 'Administración',
      items: [
        {
          label: 'Usuarios', icon: "pi pi-users", command: () => {
            this.router.navigateByUrl('/app/admin/usuarios');
            this.sidebarVisible = false;
          }
        },
        {
          label: 'Entidades', icon: "pi pi-building-columns", command: () => {
            this.router.navigateByUrl('/app/admin/entidades');
            this.sidebarVisible = false;
          }
        }
      ]
    });
  }

  protected logout() {
    this.authService.logout()
  }
}
