const {createElement}=require("react");
const {LinearHolidaysAngel}=require("../icons/LinearHolidaysAngel.cjs");
const styles={linear:LinearHolidaysAngel};
function Angel({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Angel=Angel;
