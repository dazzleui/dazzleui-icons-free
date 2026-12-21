const {createElement}=require("react");
const {LinearMoneyVault}=require("../icons/LinearMoneyVault.cjs");
const styles={linear:LinearMoneyVault};
function Vault({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Vault=Vault;
