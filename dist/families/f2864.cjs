const {createElement}=require("react");
const {LinearHolidaysMenorahAlt}=require("../icons/LinearHolidaysMenorahAlt.cjs");
const styles={linear:LinearHolidaysMenorahAlt};
function MenorahAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MenorahAlt=MenorahAlt;
