// rooms.component.ts
import { Component, OnInit } from '@angular/core';
import { RoomsService } from '../../services/rooms.service';
import { Router } from '@angular/router';

import { TableModule } from 'primeng/table';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { DropdownModule } from 'primeng/dropdown';
import { TextareaModule } from 'primeng/textarea';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CardModule } from 'primeng/card';
import { FileUploadModule } from 'primeng/fileupload';
import { TagModule } from 'primeng/tag';
import { InputNumberModule } from 'primeng/inputnumber';
import { RadioButtonModule } from 'primeng/radiobutton';
import { ChipsModule } from 'primeng/chips';
import { ConfirmationService } from 'primeng/api';
import { ConfirmDialogModule } from 'primeng/confirmdialog';


@Component({
  selector: 'app-rooms',
  standalone: true,
  templateUrl: './rooms.component.html',
  styleUrls: ['./rooms.component.scss'],
  imports: [
    CommonModule,
    FormsModule,
    TableModule,
    InputTextModule,
    ButtonModule,
    DialogModule,
    DropdownModule,
    TextareaModule,
    ToastModule,
    CardModule,
    FileUploadModule,
    TagModule,
    InputNumberModule,
    RadioButtonModule,
    ChipsModule,
    ConfirmDialogModule
  ],
  providers: [MessageService,ConfirmationService],
})
export class RoomsComponent implements OnInit {
  rooms: any[] = [];
  filteredRooms: any[] = [];
  searchQuery: string = '';
  uploading: boolean = false;
  bedTypeOptions: string[] = ['Single', 'Double', 'Queen', 'King'];

  displayCreateDialog: boolean = false;
  newRoom: any = {
    name: '',
    description: '',
    bedtype: '',
    amenities: [],
    price: null,
    image: '',
    imageFile: null,
    status: 'active'
  };
  editingRoomId: number | null = null;


  constructor(
    private roomService: RoomsService,
    private messageService: MessageService,
    private confirmationService: ConfirmationService
  ) {}

  ngOnInit(): void {
    this.loadRooms();
  }

  loadRooms(): void {
    this.roomService.getRooms().subscribe({
      next: (res: any) => {
        if (res.success) {
          this.rooms = res.data;
          this.filteredRooms = res.data;
        }
      },
      error: (err) => {
        console.error('Failed to load rooms', err);
      }
    });
  }

  searchRooms(): void {
    const query = this.searchQuery.toLowerCase();
    this.filteredRooms = this.rooms.filter(room =>
      room.name.toLowerCase().includes(query) ||
      room.description.toLowerCase().includes(query)
    );
  }

  openCreateRoomDialog(): void {
    this.resetNewRoom();
    this.editingRoomId = null;
    this.displayCreateDialog = true;
  }

  onImageSelect(event: any): void {
    const file = event.files[0];
    this.newRoom.imageFile = file;

    const reader = new FileReader();
    reader.onload = e => {
      this.newRoom.image = (e.target as any).result;
    };
    reader.readAsDataURL(file);
    if (event && event.options && event.options.clear) {
      event.options.clear();
    }
  }

  saveNewRoom(): void {
    if (!this.validateRoomForm()) {
      return;
    }
  
    const formData = new FormData();
    formData.append('name', this.newRoom.name);
    formData.append('description', this.newRoom.description);
    formData.append('bedtype', this.newRoom.bedtype);
    formData.append('amenities', JSON.stringify(this.newRoom.amenities));
    formData.append('price', this.newRoom.price);
    formData.append('status', this.newRoom.status);
  
    if (this.newRoom.imageFile) {
      formData.append('image', this.newRoom.imageFile);
    }
  
    if (this.editingRoomId) {
      // EDIT ROOM
      this.roomService.updateRoomWithImage(this.editingRoomId, formData).subscribe({
        next: (res: any) => {
          if (res.success) {
            this.messageService.add({ severity: 'success', summary: 'Success', detail: 'Room updated successfully' });
            this.displayCreateDialog = false;
            setTimeout(() => {
              this.loadRooms();
            }, 100);
            this.resetNewRoom();
          }
        },
        error: (err:any) => {
          this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Room update failed' });
        }
      });
    } else {
      // CREATE ROOM
      this.roomService.createRoomWithImage(formData).subscribe({
        next: (res: any) => {
          if (res.success) {
            this.messageService.add({ severity: 'success', summary: 'Success', detail: 'Room created successfully' });
            this.displayCreateDialog = false;
            this.loadRooms();
            this.resetNewRoom();
          }
        },
        error: (err) => {
          this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Room creation failed' });
        }
      });
    }
  }
  

  validateRoomForm(): boolean {
    if (!this.newRoom.name || !this.newRoom.bedtype || !this.newRoom.price) {
      this.messageService.add({ severity: 'warn', summary: 'Validation Error', detail: 'Please fill all required fields' });
      return false;
    }
    return true;
  }

  resetNewRoom(): void {
    this.newRoom = {
      name: '',
      description: '',
      bedtype: '',
      amenities: [], 
      price: null,
      image: '',
      imageFile: null,
      status: 'active'
    };
  }
  
  editRoom(room: any): void {
    this.newRoom = {
      name: room.name,
      description: room.description,
      bedtype: room.bedtype,
      amenities: Array.isArray(room.amenities) ? room.amenities : JSON.parse(room.amenities || []),
      price: room.price,
      image: room.image,
      imageFile: null,
      status: room.status
    };
    this.editingRoomId = room.id;
    this.displayCreateDialog = true;
  }
  
deleteRoom(room: any): void {
  this.confirmationService.confirm({
    message: `Are you sure you want to delete the room "${room.name}"?`,
    header: 'Confirm Deletion',
    icon: 'pi pi-exclamation-triangle',
    acceptButtonStyleClass: 'p-button-danger',
    acceptLabel: 'Yes',
    rejectLabel: 'No',
    accept: () => {
      this.roomService.deleteRoom(room.id).subscribe({
        next: (res: any) => {
          if (res.success) {
            this.messageService.add({ severity: 'success', summary: 'Success', detail: 'Room deleted successfully' });
            this.loadRooms();
          }
        },
        error: (err: any) => {
          this.messageService.add({ severity: 'error', summary: 'Error', detail: err.error?.message || 'Room deletion failed' });
        }
      });
    }
  });
}

  
}