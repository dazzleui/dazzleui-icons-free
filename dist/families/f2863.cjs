const {createElement}=require("react");
const {LinearHolidaysMenorahAlt1}=require("../icons/LinearHolidaysMenorahAlt1.cjs");
const styles={linear:LinearHolidaysMenorahAlt1};
function MenorahAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MenorahAlt1=MenorahAlt1;
