const parcelEvents = require('../events/parcelEvents');

parcelEvents.on('parcel-booked', async ({ trackingId, destinationCity, email }) => {
  try {
    console.log(
      `[NOTIFY] start | ${new Date().toISOString()} | Sending SMS/email for ${trackingId} -> ${destinationCity} (${email || 'N/A'})`
    );

    await new Promise((resolve) => setTimeout(resolve, 2000));

    console.log(
      `[NOTIFY] done  | ${new Date().toISOString()} | Notification sent for ${trackingId}`
    );
  } catch (err) {
    console.error(`[NOTIFY] error | ${new Date().toISOString()} | ${err.message}`);
  }
});
