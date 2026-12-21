const {createElement}=require("react");
const {LinearDevicesSimcardAlt}=require("../icons/LinearDevicesSimcardAlt.cjs");
const styles={linear:LinearDevicesSimcardAlt};
function SimcardAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.SimcardAlt=SimcardAlt;
