const {createElement}=require("react");
const {LinearHolidaysCakeChristmas}=require("../icons/LinearHolidaysCakeChristmas.cjs");
const styles={linear:LinearHolidaysCakeChristmas};
function CakeChristmas({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CakeChristmas=CakeChristmas;
