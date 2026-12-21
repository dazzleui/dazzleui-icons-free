const {createElement}=require("react");
const {LinearEnergyLinkAlt}=require("../icons/LinearEnergyLinkAlt.cjs");
const styles={linear:LinearEnergyLinkAlt};
function LinkAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.LinkAlt=LinkAlt;
