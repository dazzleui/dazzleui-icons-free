const {createElement}=require("react");
const {LinearEcommerceGiftAlt}=require("../icons/LinearEcommerceGiftAlt.cjs");
const styles={linear:LinearEcommerceGiftAlt};
function GiftAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.GiftAlt=GiftAlt;
