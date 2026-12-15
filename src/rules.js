// Zone and land-use groups. Colours follow the usual planning convention:
// homes yellow to brown, business red, industry purple, public blue, parks green.
const Z = (name, color, soft, test) => ({ name, color, soft, test });
const ZONES = [
  Z('Homes, lower density (RN-1 to RN-3)', '#f0d66b', '#f7eab0', /^RN-[123]/), Z('Homes, medium density (RN-4)', '#e3ae45', '#f1d9a0', /^RN-4/), Z('Homes, higher density (RN-5, RN-6)', '#b97a35', '#dfc09c', /^RN-[56]/),
  Z('Neighborhood business (B-1, B-2)', '#ef9a86', '#f7cfc5', /^B-[12]/), Z('Downtown business (B-3)', '#c9352f', '#e9aaa6', /^B-3/), Z('Mixed-use business (B-5, B-6)', '#9b3f55', '#d5adb8', /^B-[56]/), Z('India Street code (IS-FBC)', '#d8709c', '#efc6d7', /^IS/), Z('Transit-oriented (TOD)', '#ef7b3c', '#f8cdb2', /^TOD/),
  Z('Waterfront (WCZ, WPDZ, EWPZ)', '#3f86b0', '#b4d2e2', /^(WCZ|WPDZ|EWPZ)/), Z('Industrial (I)', '#8a72ad', '#cfc4de', /^I-/), Z('Open space (OS)', '#6fa05a', '#c3d9b8', /^OS/), Z('Site-specific agreement (C)', '#8d9a9c', '#d0d6d7', /^C\d/), Z('Other', '#b5b8b4', '#dcdedb', /.*/)];
const USES = [
  Z('Houses, 1 to 4 homes', '#f0d66b', '#f7eab0', /^(SINGLE|TWO|THREE|FOUR) FAMILY/), Z('Apartments and condos', '#cf8f3c', '#ecd2a8', /FAMILY|^CONDO|ROOMING|APARTMENT|MULTI-USE RES/), Z('Shops, offices, hotels', '#c9453c', '#ebb3ae', /RETAIL|OFFICE|COMMERCIAL|HOTEL|BED &|PRIVATE CLUB/), Z('Industry and storage', '#8a72ad', '#cfc4de', /WAREHOUSE|MANUF|WHOLESALE|INDUSTRIAL|TRANSPORT|COMMUNICATION|AUXILIARY/),
  Z('Public, school, church, nonprofit', '#3f86b0', '#b4d2e2', /GOVERN|LITERARY|RELIG|BENEV|EXEMPT/), Z('Parking lots', '#5d676a', '#b6bcbd', /PARKING/), Z('Vacant or land bank', '#9db487', '#d8e1cd', /VACANT|LAND BANK/), Z('Not recorded', '#b5b8b4', '#dcdedb', /.*/)];
const memo = (L, m = {}) => k => m[k] ??= L.find(z => z.test.test(k || ''));
export const zoneInfo = memo(ZONES), useGroup = memo(USES), PALETTES = { zones: ZONES, uses: USES };
// Share of a day's traffic in each hour. A typical city pattern, not a Portland measurement.
export const HOURS = {
  weekday: [.8, .5, .4, .4, .7, 1.7, 3.9, 6.4, 7.1, 5.8, 5.3, 5.7, 6.2, 6.2, 6.6, 7.5, 8.5, 9, 7.2, 5.4, 4.2, 3.4, 2.4, 1.5],
  weekend: [1.4, 1, .8, .5, .5, .8, 1.6, 2.7, 4, 5.2, 6, 6.6, 7, 6.9, 6.7, 6.6, 6.4, 6.1, 5.6, 4.8, 4, 3.4, 2.7, 2]
};
