package com.sa.jwt.mappers;

import com.sa.jwt.dtos.LoginResp;
import com.sa.jwt.dtos.UserResp;
import com.sa.jwt.models.User;
import org.mapstruct.*;

@Mapper(componentModel = "spring",
        collectionMappingStrategy = CollectionMappingStrategy.SETTER_PREFERRED,
        unmappedTargetPolicy = ReportingPolicy.IGNORE,
        nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE)
public interface UserMapper {

    @Mapping(target = "token", source = "token")
    @Mapping(target = "tokenType", source = "tokenType")
    LoginResp userToLoginResponse(User user, String token, String tokenType);

    UserResp userToUserRespDTO(User user);

}
