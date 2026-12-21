const {createElement}=require("react");
const {LinearSecurityShieldHeart}=require("../icons/LinearSecurityShieldHeart.cjs");
const styles={linear:LinearSecurityShieldHeart};
function ShieldHeart({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ShieldHeart=ShieldHeart;
