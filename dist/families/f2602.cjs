const {createElement}=require("react");
const {LinearEnergyLinkAlt1}=require("../icons/LinearEnergyLinkAlt1.cjs");
const styles={linear:LinearEnergyLinkAlt1};
function LinkAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.LinkAlt1=LinkAlt1;
