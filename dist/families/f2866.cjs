const {createElement}=require("react");
const {LinearHolidaysMistletoe}=require("../icons/LinearHolidaysMistletoe.cjs");
const styles={linear:LinearHolidaysMistletoe};
function Mistletoe({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Mistletoe=Mistletoe;
