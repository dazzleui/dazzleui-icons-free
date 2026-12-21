const {createElement}=require("react");
const {LinearSecurityShieldDollar}=require("../icons/LinearSecurityShieldDollar.cjs");
const styles={linear:LinearSecurityShieldDollar};
function ShieldDollar({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ShieldDollar=ShieldDollar;
