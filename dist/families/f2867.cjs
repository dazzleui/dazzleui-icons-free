const {createElement}=require("react");
const {LinearHolidaysOrnamentAlt}=require("../icons/LinearHolidaysOrnamentAlt.cjs");
const styles={linear:LinearHolidaysOrnamentAlt};
function OrnamentAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.OrnamentAlt=OrnamentAlt;
