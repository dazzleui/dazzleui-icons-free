const {createElement}=require("react");
const {LinearDevicesSimcardSlash}=require("../icons/LinearDevicesSimcardSlash.cjs");
const styles={linear:LinearDevicesSimcardSlash};
function SimcardSlash({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.SimcardSlash=SimcardSlash;
