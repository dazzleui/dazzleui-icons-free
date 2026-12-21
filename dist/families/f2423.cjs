const {createElement}=require("react");
const {LinearEcommerceGemAlt}=require("../icons/LinearEcommerceGemAlt.cjs");
const styles={linear:LinearEcommerceGemAlt};
function GemAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.GemAlt=GemAlt;
