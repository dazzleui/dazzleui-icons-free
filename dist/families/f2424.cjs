const {createElement}=require("react");
const {LinearEcommerceGem}=require("../icons/LinearEcommerceGem.cjs");
const styles={linear:LinearEcommerceGem};
function Gem({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Gem=Gem;
