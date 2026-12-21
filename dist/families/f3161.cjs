const {createElement}=require("react");
const {LinearSecurityShieldSlashAlt}=require("../icons/LinearSecurityShieldSlashAlt.cjs");
const styles={linear:LinearSecurityShieldSlashAlt};
function ShieldSlashAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ShieldSlashAlt=ShieldSlashAlt;
