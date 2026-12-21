const {createElement}=require("react");
const {LinearEnergyLinkSlash}=require("../icons/LinearEnergyLinkSlash.cjs");
const styles={linear:LinearEnergyLinkSlash};
function LinkSlash({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.LinkSlash=LinkSlash;
