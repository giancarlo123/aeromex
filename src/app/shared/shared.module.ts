import { NgModule } from '@angular/core';
import {CommonModule, NgOptimizedImage} from '@angular/common';
import { NavbarComponent } from '@components/navbar/navbar.component';
import { ButtonComponent } from '@components/button/button.component';
import { AmStatusbarComponent } from '@components/am-statusbar/am-statusbar.component';
import { ChooseLanguageComponent } from '@components/choose-language/choose-language.component';
import { ClockComponent } from '@components/clock/clock.component';
import { ButtonLanguagesComponent } from '@components/button-languages/button-languages.component';
import { LanguagesModalComponent } from '@modals/languages-modal/languages-modal.component';
import { FinderpnrModalComponent } from '@modals/finderpnr-modal/finderpnr-modal.component'
import {TranslateModule} from "@ngx-translate/core";
import { AmFooterComponent } from '@components/am-footer/am-footer.component';
import {AmKeyboardComponent} from "@components/am-keyboard/am-keyboard.component";
import { FormsModule, ReactiveFormsModule } from "@angular/forms"
import {AmKeyComponent} from "@components/am-keyboard/am-key/am-key.component";
import { UpgradePremierModalComponent } from '@modals/upgrade-premier-modal/upgrade-premier-modal.component';
import { AmBarFrecuentComponent } from '@components/am-bar-frecuent/am-bar-frecuent.component';
import { AmLoadingComponent } from '@components/am-loading/am-loading.component';
import { AmKeyboardDirective } from '@components/am-keyboard/am-keyboard.directive';
import { AmInactiveDirective } from '@directives/am-inactive.directive';
import { BookingClassBoxesComponent } from '@components/booking-class-boxes/booking-class-boxes.component';
import { AmSeatCircleComponent } from '@components/am-seat-circle/am-seat-circle.component';
import { AmRowSeatComponent } from '@components/am-row-seat/am-row-seat.component';
import { AmColumnSeatComponent } from '@components/am-column-seat/am-column-seat.component';
import { WaitModalComponent } from '@modals/wait-modal/wait-modal.component';
import { AmSelectPassengerComponent } from '@components/am-select-passenger/am-select-passenger.component'
import {
  AMPMPipe,
  HourTo24FromAMPMDatePipe,
  LocalizedDatePipe,
  LoyaltyProgramsPipe,
  SeatUbicationPipe
} from '@pipes/loyalty-programs.pipe';
import {NameInitialsPipe, ShortUUIDPipe} from '@pipes/short-uuid.pipe';
import { AmShowVideoComponent } from './components/am-show-video/am-show-video.component';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { AmScrollComponent } from '@components/am-scroll/am-scroll.component';
import { AmCounterComponent } from '@components/am-bags-table-components/am-counter/am-counter.component';
import { AmBagsBannerComponent } from '@components/am-bags-banner/am-bags-banner.component';
import { AmBagsTableComponent } from '@components/am-bags-table-components/am-bags-table/am-bags-table.component';
import { AmBagsPassengerComponent } from '@components/am-bags-table-components/am-bags-passenger/am-bags-passenger.component';
import { AlertPremierDisclaimerComponent } from '@modals/alert-premier-disclaimer/alert-premier-disclaimer.component';
import { ConfirmPremierDislaimerComponent } from '@modals/confirm-premier-dislaimer/confirm-premier-dislaimer.component';
import {ScanpassportModalComponent} from "@modals/scanpassport-modal/scanpassport-modal.component";
import { SelectModalComponent } from './modals/select-modal/select-modal.component';
import { AmPaxTitleComponent } from './components/am-pax-title/am-pax-title.component';
import { IconFormCorrectComponent } from './components/icon-form-correct/icon-form-correct.component';
import { PhoneInputComponent } from './components/phone-input/phone-input.component';
import { AmBagsPaymentComponent } from './components/am-bags-table-components/am-bags-payment/am-bags-payment.component';
import { AmBagsFooterCountBagsComponent } from './components/am-bags-table-components/am-bags-footer-count-bags/am-bags-footer-count-bags.component';
import { AmBagStatusComponent } from './components/am-bags-table-components/am-bag-status/am-bag-status.component';
import { AmImageComponent } from './components/am-image/am-image.component';
import { BagsModalComponent } from './modals/bags-modal/bags-modal.component';
import { AmBagRedeemedComponent } from './components/am-bags-table-components/am-bag-redeemed/am-bag-redeemed.component';
import { AmBagsTableCarryonComponent } from './components/am-bags-table-components/am-bags-table-carryon/am-bags-table-carryon.component';
import { AmBagDetailCarryonComponent } from './components/am-bags-table-components/am-bag-detail-carryon/am-bag-detail-carryon.component';
import { AmBagPriceCarryonComponent } from './components/am-bags-table-components/am-bag-price-carryon/am-bag-price-carryon.component';
import { AmBagAddCarryonComponent } from './components/am-bags-table-components/am-bag-add-carryon/am-bag-add-carryon.component';
import { AmCheckBoxComponent } from './components/am-check-box/am-check-box.component';
import { AmBagsFooterResumeComponent } from './components/am-bags-table-components/am-bags-footer-resume/am-bags-footer-resume.component';
import { Bags20kgOnlyWebAppModalComponent } from './modals/bags-20kg-only-web-app-modal/bags-20kg-only-web-app-modal.component';
import { AmStatusPaymentComponent } from './components/am-status-payment/am-status-payment.component';
import { modalRefactorComponent } from './modals/modal-refactor/modal-refactor.component';
import { FormErrorMessageComponent } from './components/form-error-message/form-error-message.component';
import { AmInputFormComponent } from './components/am-input-form/am-input-form.component';
import { AmSelectFormComponent } from './components/am-select-form/am-select-form.component';
import { AmDateFormComponent } from './components/am-date-form/am-date-form.component';
import {IropsonoElegibleModalComponent} from "./modals/irops/IropsonoElegibleModal.component";
import { FlightStatusAlertComponent } from './components/srIrops/flight-status-alert/flight-status-alert.component';
import { TitleIropsViewComponent } from './components/srIrops/title-irops-view/title-irops-view.component';
import { SubtitleIropsViewComponent } from './components/srIrops/subtitle-irops-view/subtitle-irops-view.component';
import { AmpassengerButtonSelectComponent } from './components/ampassenger-button-select/ampassenger-button-select.component';
import { NewFlightInfoIropsViewComponent } from './components/srIrops/new-flight-info-irops-view/new-flight-info-irops-view.component';
import { ItineraryAfectedIropsViewComponent } from './components/srIrops/itinerary-afected-irops-view/itinerary-afected-irops-view.component';
import { ItineraryCanceledIropsViewComponent } from './components/srIrops/itinerary-canceled-irops-view/itinerary-canceled-irops-view.component';
import { BannerIropsViewComponent } from './components/srIrops/banner-irops-view/banner-irops-view.component';
import { ErrorsModalComponent } from './modals/errors/errors-modal/errors-modal.component';
import { ErrorsModalDestinationComponent } from './modals/errors/errors-modal-destination/errors-modal-destination.component';
import { IropsAfectedNoKioskComponent } from './modals/irops-afected-no-kiosk/irops-afected-no-kiosk.component';
import { AmFlightInfoBannerComponent } from './components/am-flight-info-banner/am-flight-info-banner.component';
import { ModalApllyInfoComponent } from './modals/modal-aplly-info/modal-aplly-info.component';
import { AmRowPlaneComponent } from '@components/am_plane_config/am-row-plane/am-row-plane.component';
import { AmSeatPlaneComponent } from './components/am_plane_config/am-seat-plane/am-seat-plane.component';
import { AmMapPlaneComponent } from './components/am_plane_config/am-map-plane/am-map-plane.component';
import { AmFlightItineraryComponent } from './components/am-flight-itinerary/am-flight-itinerary.component';
import { AmScrollDirective } from '@app/directives/am-scroll-directive';
import { AmCalendarComponent } from './modals/am-calendar/am-calendar.component';
import { AmCalendarItemComponent } from './components/am-calendar/am-calendar-item/am-calendar-item.component';
import { AmCalendarMonthComponent } from './components/am-calendar/am-calendar-month/am-calendar-month.component';
import { MagnifyVideoModalComponent } from './modals/magnify-video-modal/magnify-video-modal.component';
import {AmFlightStatusPipe} from "@pipes/am-flight-status.pipe";
import { BannerIropsFlightInfoComponent } from './components/banner-irops-flight-info/banner-irops-flight-info.component';
import { AmButtonCalendarComponent } from './components/am-button-calendar/am-button-calendar.component';
import { ModalDisclaimerUSPersonComponent } from './modals/modal-disclaimer-usperson/modal-disclaimer-usperson.component';
import { ModalNoticeCanadaComponent } from './modals/modal-canada/modal-canada.component';
import { FlightDetailModalComponent } from './modals/flight-detail-modal/flight-detail-modal.component';
import { IropReviewItineraryComponent } from './components/srIrops/irop-review-itinerary/irop-review-itinerary.component';
import { AmFlightSelectItineraryComponent } from './components/am-flight-select-itinerary/am-flight-select-itinerary.component';
@NgModule({
  declarations: [
    NavbarComponent,
    ButtonComponent,
    AmStatusbarComponent,
    ChooseLanguageComponent,
    ClockComponent,
    ButtonLanguagesComponent,
    LanguagesModalComponent,
    FinderpnrModalComponent,
    AmKeyboardComponent,
    AmKeyComponent,
    AmFooterComponent,
    AmBarFrecuentComponent,
    UpgradePremierModalComponent,
    AmKeyboardDirective,
    AmLoadingComponent,
    AmInactiveDirective,
    BookingClassBoxesComponent,
    AmSeatCircleComponent,
    AmRowSeatComponent,
    AmColumnSeatComponent,
    WaitModalComponent,
    AmSelectPassengerComponent,
    LoyaltyProgramsPipe,
    ShortUUIDPipe,
    AmShowVideoComponent,
    AmScrollComponent,
    AmCounterComponent,
    AmBagsBannerComponent,
    AmBagsPassengerComponent,
    AmBagsTableComponent,
    AlertPremierDisclaimerComponent,
    ConfirmPremierDislaimerComponent,
    ScanpassportModalComponent,
    ConfirmPremierDislaimerComponent,
    SelectModalComponent,
    PhoneInputComponent,
    AmPaxTitleComponent,
    IconFormCorrectComponent,
    IconFormCorrectComponent,
    SelectModalComponent,
    AmBagsPaymentComponent,
    AmBagsFooterCountBagsComponent,
    AmBagStatusComponent,
    AmBagRedeemedComponent,
    AmImageComponent,
    BagsModalComponent,
    AMPMPipe,
    HourTo24FromAMPMDatePipe,
    AmBagsTableCarryonComponent,
    AmBagDetailCarryonComponent,
    AmBagPriceCarryonComponent,
    AmBagAddCarryonComponent,
    AmCheckBoxComponent,
    AmBagsFooterResumeComponent,
    Bags20kgOnlyWebAppModalComponent,
    modalRefactorComponent,
    AmStatusPaymentComponent,
    FormErrorMessageComponent,
    AmInputFormComponent,
    AmSelectFormComponent,
    AmDateFormComponent,
    IropsonoElegibleModalComponent,
    FlightStatusAlertComponent,
    ItineraryAfectedIropsViewComponent,
    ItineraryCanceledIropsViewComponent,
    SubtitleIropsViewComponent,
    TitleIropsViewComponent,
    BannerIropsViewComponent,
    ErrorsModalComponent,
    ErrorsModalDestinationComponent,
    AmpassengerButtonSelectComponent,
    NewFlightInfoIropsViewComponent,
    TitleIropsViewComponent,
    BannerIropsViewComponent,
    IropsAfectedNoKioskComponent,
    AmFlightInfoBannerComponent,
    ModalApllyInfoComponent,
    AmRowPlaneComponent,
    AmSeatPlaneComponent,
    AmMapPlaneComponent,
    AmFlightItineraryComponent,
    AmScrollDirective,
    AmCalendarComponent,
    AmCalendarItemComponent,
    AmCalendarMonthComponent,
    MagnifyVideoModalComponent,
    LocalizedDatePipe,
    AmFlightStatusPipe,
    BannerIropsFlightInfoComponent,
    AmButtonCalendarComponent,
    ModalDisclaimerUSPersonComponent,
    ModalNoticeCanadaComponent,
    IropReviewItineraryComponent,
    FlightDetailModalComponent,
    SeatUbicationPipe,
    NameInitialsPipe,
    AmFlightSelectItineraryComponent,
  ],
    exports: [
        NavbarComponent,
        ButtonComponent,
        AmStatusbarComponent,
        ChooseLanguageComponent,
        ClockComponent,
        ButtonLanguagesComponent,
        FinderpnrModalComponent,
        TranslateModule,
        AmKeyboardComponent,
        AmKeyComponent,
        AmFooterComponent,
        FormsModule,
        ReactiveFormsModule,
        AmBarFrecuentComponent,
        AmLoadingComponent,
        UpgradePremierModalComponent,
        BookingClassBoxesComponent,
        AmSeatCircleComponent,
        AmRowSeatComponent,
        AmColumnSeatComponent,
        AmSelectPassengerComponent,
        AmCounterComponent,
        AmBagsBannerComponent,
        WaitModalComponent,
        AmKeyboardDirective,
        AmInactiveDirective,
        LoyaltyProgramsPipe,
        ShortUUIDPipe,
        FormsModule,
        ReactiveFormsModule,
        AmShowVideoComponent,
        AmBagsTableComponent,
        AmScrollComponent,
        AmBagsPassengerComponent,
        PhoneInputComponent,
        AmPaxTitleComponent,
        IconFormCorrectComponent,
        AmImageComponent,
        AMPMPipe,
        NgbModule,
        NgOptimizedImage,
        AmBagsTableCarryonComponent,
        AmBagDetailCarryonComponent,
        AmBagPriceCarryonComponent,
        AmBagAddCarryonComponent,
        AmCheckBoxComponent,
        AmBagsFooterResumeComponent,
        Bags20kgOnlyWebAppModalComponent,
        modalRefactorComponent,
        AmStatusPaymentComponent,
        FormErrorMessageComponent,
        AmInputFormComponent,
        AmSelectFormComponent,
        AmDateFormComponent,
        IropsonoElegibleModalComponent,
        FlightStatusAlertComponent,
        ItineraryAfectedIropsViewComponent,
        ItineraryCanceledIropsViewComponent,
        SubtitleIropsViewComponent,
        TitleIropsViewComponent,
        BannerIropsViewComponent,
        ErrorsModalComponent,
        ErrorsModalDestinationComponent,
        AmpassengerButtonSelectComponent,
        AmpassengerButtonSelectComponent,
        NewFlightInfoIropsViewComponent,
        BannerIropsViewComponent,
        IropsAfectedNoKioskComponent,
        AmFlightInfoBannerComponent,
        ModalApllyInfoComponent,
        AmRowPlaneComponent,
        AmMapPlaneComponent,
        AmFlightItineraryComponent,
        AmScrollDirective,
        AmCalendarComponent,
        AmCalendarItemComponent,
        AmCalendarMonthComponent,
        AmSeatPlaneComponent,
        MagnifyVideoModalComponent,
        LocalizedDatePipe,
        HourTo24FromAMPMDatePipe,
        AmFlightStatusPipe,
        BannerIropsFlightInfoComponent,
        AmButtonCalendarComponent,
      ModalDisclaimerUSPersonComponent,
      ModalNoticeCanadaComponent,
      FlightDetailModalComponent,
      IropReviewItineraryComponent,
      SeatUbicationPipe,
      NameInitialsPipe,
      AmFlightSelectItineraryComponent
    ],
  imports: [
    TranslateModule,
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    NgbModule,
    NgOptimizedImage
  ]
})
export class SharedModule { }
