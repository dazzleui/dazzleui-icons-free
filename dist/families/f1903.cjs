const {createElement}=require("react");
const {LinearAutomotiveGaugeLow}=require("../icons/LinearAutomotiveGaugeLow.cjs");
const styles={linear:LinearAutomotiveGaugeLow};
function GaugeLow({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.GaugeLow=GaugeLow;
