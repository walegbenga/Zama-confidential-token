// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {FHE} from "@fhevm/solidity/lib/FHE.sol";
import {ConfidentialFungibleToken} from "@openzeppelin/confidential-contracts/token/ConfidentialFungibleToken.sol";
import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";

contract TestingConfidentialToken is ConfidentialFungibleToken, Ownable {
    constructor(address initialRecipient)
        ConfidentialFungibleToken("Testing Confidential Token", "TCT", "")
        Ownable(msg.sender)
    {
        address to = (initialRecipient == address(0)) ? msg.sender : initialRecipient;
        _mint(to, FHE.asEuint64(1_000_000 * 1e6));
    }
}
